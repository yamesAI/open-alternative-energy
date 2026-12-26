#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Official YouTube Data API v3 batch uploader for OpenSourceAlternativeEnergy videos.

Supports two auth modes:
  1) Bearer token in $YOUTUBE_ACCESS_TOKEN (zero dependencies, works with proxy-swapped secrets):
       python3 scripts/youtube_upload.py --use-env-token --privacy unlisted
  2) Local Google OAuth Desktop client_secret.json:
       pip install google-api-python-client google-auth-oauthlib
       python3 scripts/youtube_upload.py --client-secrets client_secret.json --privacy unlisted

Defaults to privacyStatus="unlisted" so you can review captions, thumbnails, and links in
YouTube Studio before switching to Public.
"""

from __future__ import annotations

import argparse
import json
import os
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
META_FILE = ROOT / "scripts" / "youtube_metadata.json"
DIST_DIR = ROOT / "youtube-dist"
SCOPES = ["https://www.googleapis.com/auth/youtube.upload"]


def upload_with_bearer_token(token: str, videos: list[dict], privacy: str) -> int:
    for v in videos:
        video_path = DIST_DIR / v["file"]
        if not video_path.exists():
            print(f"Skipping missing video {video_path}")
            continue
        meta_body = json.dumps({
            "snippet": {
                "title": v["title"],
                "description": v["description"],
                "tags": v["tags"],
                "categoryId": "28",  # Science & Technology
                "defaultLanguage": "en",
            },
            "status": {
                "privacyStatus": privacy,
                "selfDeclaredMadeForKids": False,
            },
        }).encode("utf-8")

        file_size = video_path.stat().st_size
        init_url = "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status"
        init_req = urllib.request.Request(
            init_url,
            data=meta_body,
            method="POST",
            headers={
                "Authorization": f"Bearer {token}",
                "Content-Type": "application/json; charset=UTF-8",
                "X-Upload-Content-Length": str(file_size),
                "X-Upload-Content-Type": "video/mp4",
            },
        )
        print(f"Initiating upload for {v['file']} ({file_size / (1024*1024):.1f} MB, {privacy})...")
        try:
            with urllib.request.urlopen(init_req, timeout=60) as resp:
                upload_url = resp.headers.get("Location")
        except urllib.error.HTTPError as e:
            print(f"  ERROR initiating upload ({e.code}): {e.read().decode('utf-8', 'replace')}")
            return 1

        if not upload_url:
            print("  ERROR: Missing resumable upload Location header.")
            return 1

        put_req = urllib.request.Request(
            upload_url,
            data=video_path.read_bytes(),
            method="PUT",
            headers={
                "Authorization": f"Bearer {token}",
                "Content-Type": "video/mp4",
                "Content-Length": str(file_size),
            },
        )
        try:
            with urllib.request.urlopen(put_req, timeout=300) as resp:
                result = json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            print(f"  ERROR uploading media ({e.code}): {e.read().decode('utf-8', 'replace')}")
            return 1

        vid_id = result["id"]
        print(f"  -> Uploaded: https://youtu.be/{vid_id}")

        thumb_name = v.get("thumbnail")
        if thumb_name and (DIST_DIR / thumb_name).exists():
            thumb_bytes = (DIST_DIR / thumb_name).read_bytes()
            t_req = urllib.request.Request(
                f"https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId={vid_id}&uploadType=media",
                data=thumb_bytes,
                method="POST",
                headers={
                    "Authorization": f"Bearer {token}",
                    "Content-Type": "image/jpeg",
                    "Content-Length": str(len(thumb_bytes)),
                },
            )
            try:
                with urllib.request.urlopen(t_req, timeout=60):
                    print(f"  -> Thumbnail set: {thumb_name}")
            except urllib.error.HTTPError as e:
                print(f"  NOTE: Thumbnail skipped ({e.code}; channel may require phone verification): {e.read().decode('utf-8', 'replace')[:200]}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Upload rendered OpenSourceAlternativeEnergy videos to YouTube.")
    parser.add_argument("--use-env-token", action="store_true", help="Authenticate with $YOUTUBE_ACCESS_TOKEN")
    parser.add_argument("--client-secrets", help="Path to Google OAuth desktop client_secret.json")
    parser.add_argument("--privacy", choices=["private", "unlisted", "public"], default="unlisted")
    parser.add_argument("--only", help="Optional single filename to upload (e.g. 00-launch-trailer-16x9.mp4)")
    args = parser.parse_args()

    videos = json.loads(META_FILE.read_text(encoding="utf-8"))
    if args.only:
        videos = [v for v in videos if v["file"] == args.only]
        if not videos:
            print(f"No metadata entry found for {args.only}")
            return 1

    if args.use_env_token:
        token = os.environ.get("YOUTUBE_ACCESS_TOKEN", "").strip()
        if not token:
            print("YOUTUBE_ACCESS_TOKEN is not set.")
            return 1
        return upload_with_bearer_token(token, videos, args.privacy)

    if not args.client_secrets:
        print("Pass either --use-env-token or --client-secrets <path>.")
        return 1

    try:
        from google_auth_oauthlib.flow import InstalledAppFlow
        from googleapiclient.discovery import build
        from googleapiclient.http import MediaFileUpload
    except ImportError:
        print("Install dependencies first:\n  pip install google-api-python-client google-auth-oauthlib")
        return 1

    flow = InstalledAppFlow.from_client_secrets_file(args.client_secrets, SCOPES)
    creds = flow.run_local_server(port=0)
    youtube = build("youtube", "v3", credentials=creds)

    for v in videos:
        video_path = DIST_DIR / v["file"]
        if not video_path.exists():
            print(f"Skipping missing video {video_path}")
            continue
        body = {
            "snippet": {
                "title": v["title"],
                "description": v["description"],
                "tags": v["tags"],
                "categoryId": "28",
                "defaultLanguage": "en",
            },
            "status": {
                "privacyStatus": args.privacy,
                "selfDeclaredMadeForKids": False,
            },
        }
        print(f"Uploading {v['file']} ({args.privacy})...")
        req = youtube.videos().insert(
            part="snippet,status",
            body=body,
            media_body=MediaFileUpload(str(video_path), chunksize=-1, resumable=True, mimetype="video/mp4"),
        )
        resp = req.execute()
        vid_id = resp["id"]
        print(f"  -> Uploaded: https://youtu.be/{vid_id}")

        thumb_name = v.get("thumbnail")
        if thumb_name and (DIST_DIR / thumb_name).exists():
            youtube.thumbnails().set(
                videoId=vid_id,
                media_body=MediaFileUpload(str(DIST_DIR / thumb_name), mimetype="image/jpeg"),
            ).execute()
            print(f"  -> Thumbnail set: {thumb_name}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
