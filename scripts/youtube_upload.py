#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Official YouTube Data API v3 batch uploader for OpenSourceAlternativeEnergy videos.

Defaults to privacyStatus="unlisted" so you can review captions, thumbnails, and links in
YouTube Studio before switching to Public.

Prerequisites (run locally with your Google Cloud OAuth Desktop client_secret.json):
  pip install google-api-python-client google-auth-oauthlib
  python3 scripts/youtube_upload.py --client-secrets client_secret.json --privacy unlisted
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
META_FILE = ROOT / "scripts" / "youtube_metadata.json"
DIST_DIR = ROOT / "youtube-dist"
SCOPES = ["https://www.googleapis.com/auth/youtube.upload"]


def main() -> int:
    parser = argparse.ArgumentParser(description="Upload rendered OpenSourceAlternativeEnergy videos to YouTube.")
    parser.add_argument("--client-secrets", required=True, help="Path to Google OAuth desktop client_secret.json")
    parser.add_argument("--privacy", choices=["private", "unlisted", "public"], default="unlisted")
    parser.add_argument("--only", help="Optional single filename to upload (e.g. 00-launch-trailer-16x9.mp4)")
    args = parser.parse_args()

    try:
        from google_auth_oauthlib.flow import InstalledAppFlow
        from googleapiclient.discovery import build
        from googleapiclient.http import MediaFileUpload
    except ImportError:
        print("Install dependencies first:\n  pip install google-api-python-client google-auth-oauthlib")
        return 1

    videos = json.loads(META_FILE.read_text(encoding="utf-8"))
    if args.only:
        videos = [v for v in videos if v["file"] == args.only]
        if not videos:
            print(f"No metadata entry found for {args.only}")
            return 1

    flow = InstalledAppFlow.from_client_secrets_file(args.client_secrets, SCOPES)
    creds = flow.run_local_server(port=0)
    youtube = build("youtube", "v3", credentials=creds)

    for v in videos:
        video_path = DIST_DIR / v["file"]
        if not video_path.exists():
            print(f"Skipping missing video {video_path} (run python3 scripts/build_youtube_videos.py first)")
            continue
        body = {
            "snippet": {
                "title": v["title"],
                "description": v["description"],
                "tags": v["tags"],
                "categoryId": "28",  # Science & Technology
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
