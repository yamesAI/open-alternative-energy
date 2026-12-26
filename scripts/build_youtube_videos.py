#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Render studio-grade YouTube 16:9 Launch Trailer + 5x 9:16 YouTube Shorts (H.264/AAC MP4)
directly from OpenSourceAlternativeEnergy's verified 16:9 posters and thumbnail."""

from __future__ import annotations

import math
import os
import struct
import subprocess
import tempfile
import textwrap
import wave
from pathlib import Path
from typing import List, Tuple

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "public" / "images"
OUT_DIR = ROOT / "youtube-dist"
THUMB_SRC = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/"
    "f4f50a84-a294-4ee1-b541-7e68544c3871/youtube_launch_thumbnail_1798289202936.jpg"
)
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default()


def make_ambient_pad_wav(wav_path: Path, duration_s: float, sample_rate: int = 44100) -> None:
    """Synthesize a clean, warm, copyright-free ambient chord progression (Cadd9 -> G -> Am7 -> Fmaj7)."""
    chords = [
        (261.63, 329.63, 392.00, 587.33),  # Cadd9
        (196.00, 293.66, 392.00, 493.88),  # G
        (220.00, 261.63, 329.63, 392.00),  # Am7
        (174.61, 261.63, 329.63, 440.00),  # Fmaj7
    ]
    total_samples = int(duration_s * sample_rate)
    bar_samples = int(4.0 * sample_rate)
    fade_samples = int(1.2 * sample_rate)

    buf = bytearray()
    two_pi = 2.0 * math.pi
    for n in range(total_samples):
        t = n / sample_rate
        chord_idx = (n // bar_samples) % len(chords)
        local_pos = (n % bar_samples) / bar_samples
        # Gentle breathing swell per bar
        swell = 0.72 + 0.28 * math.sin(math.pi * local_pos)
        freqs = chords[chord_idx]
        val = 0.0
        for idx, f in enumerate(freqs):
            weight = 0.30 if idx == 0 else 0.20
            val += weight * math.sin(two_pi * f * t)
            val += (weight * 0.18) * math.sin(two_pi * (f * 2.0) * t)

        # Global fade in/out
        env = 1.0
        if n < fade_samples:
            env = n / fade_samples
        elif n > total_samples - fade_samples:
            env = max(0.0, (total_samples - n) / fade_samples)

        sample = int(max(-1.0, min(1.0, val * swell * env * 0.24)) * 32767)
        buf += struct.pack("<h", sample)

    with wave.open(str(wav_path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(bytes(buf))


def fit_cover(img: Image.Image, target_w: int, target_h: int) -> Image.Image:
    src_w, src_h = img.size
    scale = max(target_w / src_w, target_h / src_h)
    nw, nh = int(src_w * scale), int(src_h * scale)
    resized = img.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - target_w) // 2
    top = (nh - target_h) // 2
    return resized.crop((left, top, left + target_w, top + target_h))


def fit_contain_card(img: Image.Image, box_w: int, box_h: int) -> Image.Image:
    src_w, src_h = img.size
    scale = min(box_w / src_w, box_h / src_h)
    nw, nh = int(src_w * scale), int(src_h * scale)
    return img.resize((nw, nh), Image.Resampling.LANCZOS)


def render_16x9_slide(
    img_path: Path,
    kicker: str,
    headline: str,
    subline: str,
    out_path: Path,
    accent: Tuple[int, int, int] = (15, 118, 110),
) -> None:
    W, H = 1920, 1080
    canvas = Image.new("RGB", (W, H), (14, 24, 29))
    draw = ImageDraw.Draw(canvas)

    # Top sleek header bar
    draw.rectangle([(0, 0), (W, 110)], fill=(11, 20, 25))
    draw.rounded_rectangle([(48, 28), (640, 82)], radius=24, fill=accent)
    draw.text((76, 41), kicker.upper(), font=load_font(FONT_BOLD, 24), fill=(255, 255, 255))
    draw.text(
        (W - 690, 41),
        "open-alternative-energy.yamesai.workers.dev",
        font=load_font(FONT_BOLD, 24),
        fill=(148, 210, 204),
    )

    # Crisp centered 16:9 poster card
    poster = Image.open(img_path).convert("RGB")
    card_w, card_h = 1520, 740
    fitted = fit_contain_card(poster, card_w, card_h)
    px = (W - fitted.width) // 2
    py = 124 + (card_h - fitted.height) // 2
    draw.rounded_rectangle([(px - 10, py - 10), (px + fitted.width + 10, py + fitted.height + 10)], radius=22, fill=(255, 255, 255))
    canvas.paste(fitted, (px, py))

    # Bottom bold caption bar
    draw.rectangle([(0, H - 195), (W, H)], fill=(11, 20, 25))
    draw.rectangle([(0, H - 195), (W, H - 189)], fill=accent)
    draw.text((64, H - 168), headline, font=load_font(FONT_BOLD, 44), fill=(255, 255, 255))
    draw.text((64, H - 104), subline, font=load_font(FONT_REG, 30), fill=(203, 213, 225))
    canvas.save(out_path, quality=95)


def render_9x16_slide(
    img_path: Path,
    badge: str,
    headline: str,
    caption: str,
    footer: str,
    out_path: Path,
    accent: Tuple[int, int, int] = (15, 118, 110),
) -> None:
    W, H = 1080, 1920
    canvas = Image.new("RGB", (W, H), (13, 23, 28))
    draw = ImageDraw.Draw(canvas)

    # Top badge & hook headline (above center safe zone for Shorts UI)
    draw.rounded_rectangle([(64, 130), (W - 64, 200)], radius=32, fill=accent)
    draw.text((100, 148), badge.upper(), font=load_font(FONT_BOLD, 30), fill=(255, 255, 255))

    y = 240
    f_head = load_font(FONT_BOLD, 56)
    for line in textwrap.wrap(headline, width=24)[:3]:
        draw.text((68, y), line, font=f_head, fill=(255, 255, 255))
        y += 70

    # Crisp poster card centered vertically
    poster = Image.open(img_path).convert("RGB")
    fitted = fit_contain_card(poster, W - 96, 660)
    px = (W - fitted.width) // 2
    py = 540 + (660 - fitted.height) // 2
    draw.rounded_rectangle(
        [(px - 14, py - 14), (px + fitted.width + 14, py + fitted.height + 14)],
        radius=28,
        fill=(255, 255, 255),
    )
    canvas.paste(fitted, (px, py))

    # Lower bold subtitle box (safe above YouTube Shorts bottom caption zone)
    draw.rounded_rectangle([(56, 1255), (W - 56, 1550)], radius=26, fill=(22, 36, 44), outline=accent, width=4)
    cy = 1288
    f_cap = load_font(FONT_REG, 36)
    for line in textwrap.wrap(caption, width=36)[:4]:
        draw.text((90, cy), line, font=f_cap, fill=(241, 245, 249))
        cy += 50

    # Clean CTA strip
    draw.text((68, 1595), footer, font=load_font(FONT_BOLD, 30), fill=(110, 231, 183))
    draw.text((68, 1645), "100% Free MIT Plans · Link in Description", font=load_font(FONT_REG, 26), fill=(148, 163, 184))
    canvas.save(out_path, quality=95)


def assemble_video(slide_specs: List[Tuple[Path, float]], out_mp4: Path, width: int, height: int) -> None:
    total_dur = sum(d for _, d in slide_specs)
    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        wav_path = tmp / "pad.wav"
        make_ambient_pad_wav(wav_path, total_dur + 0.5)

        seg_paths: List[Path] = []
        for idx, (img_p, dur) in enumerate(slide_specs):
            seg = tmp / f"seg_{idx:02d}.mp4"
            frames = int(round(dur * 30))
            # Subtle, smooth 1.00 -> 1.05 Ken Burns zoom per slide
            vf = (
                f"scale={width}:{height},"
                f"zoompan=z='1+0.045*on/{frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
                f":d={frames}:s={width}x{height}:fps=30,"
                f"fade=t=in:st=0:d=0.35,fade=t=out:st={max(0.4, dur-0.35):.2f}:d=0.35,"
                f"format=yuv420p"
            )
            subprocess.run(
                [
                    "ffmpeg", "-y", "-loglevel", "error",
                    "-loop", "1", "-i", str(img_p),
                    "-vf", vf,
                    "-t", f"{dur:.2f}",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-an",
                    str(seg),
                ],
                check=True,
            )
            seg_paths.append(seg)

        concat_txt = tmp / "concat.txt"
        concat_txt.write_text("\n".join(f"file '{p}'" for p in seg_paths), encoding="utf-8")

        subprocess.run(
            [
                "ffmpeg", "-y", "-loglevel", "error",
                "-f", "concat", "-safe", "0", "-i", str(concat_txt),
                "-i", str(wav_path),
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest",
                "-movflags", "+faststart",
                str(out_mp4),
            ],
            check=True,
        )


def build_all() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    thumb_copy = OUT_DIR / "youtube-launch-thumbnail.jpg"
    if THUMB_SRC.exists():
        Image.open(THUMB_SRC).convert("RGB").resize((1280, 720), Image.Resampling.LANCZOS).save(thumb_copy, quality=94)

    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)

        # 1) Main 16:9 Launch Trailer (~56s)
        main_slides_cfg = [
            (THUMB_SRC if THUMB_SRC.exists() else IMG_DIR / "ebike-5-pieces-overview.jpg",
             "OPEN-SOURCE ALTERNATIVE ENERGY",
             "One $5 ESP32 / Pico 2 Brain → 5 Off-Grid Open-Source Kits",
             "100% Free MIT Plans · Zero Vendor Lock-In · Built From Local Parts in Any Country", 7.0, (15, 118, 110)),
            (IMG_DIR / "ebike-5-pieces-overview.jpg",
             "KIT 01 · CLEAN MOBILITY (48V)",
             "Convert Any Bicycle Into a Repairable 48 V E-Bike",
             "Sealed BMS pack, 60V+ red-wire fuse, VESC controller, optional solar & 3D simulator", 7.0, (15, 118, 110)),
            (IMG_DIR / "coldroom-5-pieces-overview.jpg",
             "KIT 02 · SOLAR FOOD COLD STORAGE",
             "Salt-Water Ice Jugs Replace $3,000+ of Lithium Batteries",
             "Freeze 4% salt-water jugs at midday sun — keep produce 2°C–8°C all night (SDG 2 & 12)", 7.5, (2, 132, 199)),
            (IMG_DIR / "biohub-5-pieces-overview.jpg",
             "KIT 03 · SAFEST 12V FIRST BUILD",
             "Cut Garden Water 40–60% & Track Birds/Pollinators (2–8 kHz)",
             "12V solar LiFePO4, capacitive soil probe, fail-safe NC drip valve & privacy-safe audio", 7.5, (22, 163, 74)),
            (IMG_DIR / "farmcart-5-pieces-overview.jpg",
             "KIT 04 · SHARED 48V FARM CART",
             "Same Swappable 48 V Battery Powers a Motorized Wheelbarrow",
             "Bolted steel torque arms, dead-man grip lever, 6 km/h walk cap & hill-hold brake", 7.5, (180, 83, 9)),
            (IMG_DIR / "water-5-pieces-overview.jpg",
             "KIT 05 · UN SDG 6 CLEAN WATER",
             "12 V Solar Rainwater UV-C LED Purifier (Zero Mercury Glass)",
             "5µm + 1µm carbon pre-filter + NC safety valve slams shut on cloudy water or UV fault", 7.5, (8, 145, 178)),
            (IMG_DIR / "water-step-by-step-guide.jpg",
             "BUILT FOR REAL NON-ENGINEERS",
             "10 IKEA-Style Posters · EN/ES/FR Shop Cards · 1-Click USB Flasher",
             "Simulate your own town's sunlight & rainfall free before buying a single bolt!", 8.0, (15, 118, 110)),
        ]
        main_specs: List[Tuple[Path, float]] = []
        for i, (src, kick, head, sub, dur, col) in enumerate(main_slides_cfg):
            p = tmp / f"main_{i:02d}.png"
            render_16x9_slide(src, kick, head, sub, p, col)
            main_specs.append((p, dur))
        assemble_video(main_specs, OUT_DIR / "00-launch-trailer-16x9.mp4", 1920, 1080)
        print("Built 00-launch-trailer-16x9.mp4")

        # 2) 5x Vertical YouTube Shorts (1080x1920, ~28s each)
        shorts_cfg = [
            (
                "short-01-ebike.mp4",
                (15, 118, 110),
                [
                    (IMG_DIR / "ebike-5-pieces-overview.jpg", "KIT 01 · 48V OPEN E-BIKE", "Stop Buying $3,000 Locked E-Bikes", "Convert any standard bicycle using generic local parts, a VESC controller, and a $5 ESP32/Pico 2 brain.", "open-ebike-kit.yamesai.workers.dev", 9.0),
                    (IMG_DIR / "ebike-step-by-step-guide.jpg", "4-STEP SAFETY SHEET", "Wired Safely Before Power-On", "60V+ DC fuse strictly on RED (+), fail-safe brake cut-offs, and wheel-off-ground first test.", "1-Click Browser Flasher Live (v1.0.0)", 10.0),
                    (THUMB_SRC, "FREE MIT BLUEPRINTS", "Try the Free 3D Simulator First", "Test hills, range, solar canopy & print local bike-shop cards in English, Spanish, or French.", "open-alternative-energy.yamesai.workers.dev", 8.0),
                ],
            ),
            (
                "short-02-coldroom.mp4",
                (2, 132, 199),
                [
                    (IMG_DIR / "coldroom-5-pieces-overview.jpg", "KIT 02 · SOLAR COLD ROOM", "Ice Jugs Replace $3,000 Lithium Banks", "Freeze ordinary 5L food-grade jugs of 4% salt water at midday sun to keep harvests cool 2°C–8°C all night.", "open-solar-coldroom-kit.yamesai.workers.dev", 9.5),
                    (IMG_DIR / "coldroom-step-by-step-guide.jpg", "MISTAKE-PROOF GUIDE", "Safety Built Into Every Step", "Leave 10% expansion gap, ice-bath probe test at 0.0°C, electronics OUTSIDE box + licensed HVAC pro.", "Includes 48h Thermal PCM Simulator", 9.5),
                    (THUMB_SRC, "UN SDG 2 & 12 IMPACT", "Size Your Farm Cold Room Free", "Enter your town's sunlight & get exact PV watts, jug count, and printable local store cards.", "open-alternative-energy.yamesai.workers.dev", 8.0),
                ],
            ),
            (
                "short-03-biohub.mp4",
                (22, 163, 74),
                [
                    (IMG_DIR / "biohub-5-pieces-overview.jpg", "KIT 03 · SAFEST 12V BUILD", "Cut Garden Water 50% on a $5 Brain", "Waters beds only when root-zone soil dries out — while tracking 2–8 kHz bird & pollinator return on-device.", "open-permaculture-biohub-kit.yamesai.workers.dev", 9.5),
                    (IMG_DIR / "biohub-step-by-step-guide.jpg", "ZERO CODING REQUIRED", "12V Solar DC — Beginner Friendly", "5A fuse on RED (+), 1N4007 flyback diode on the NC drip valve, Battery First → Solar Second.", "Flash in 1 Click via Chrome/Edge", 9.5),
                    (THUMB_SRC, "FREE MIT PLANS", "Try the 7-Day Soil Simulator Free", "Compare bare dirt vs deep mulch, test frost lockouts, and print neighborhood Shopkeeper Cards.", "open-alternative-energy.yamesai.workers.dev", 8.0),
                ],
            ),
            (
                "short-04-farmcart.mp4",
                (180, 83, 9),
                [
                    (IMG_DIR / "farmcart-5-pieces-overview.jpg", "KIT 04 · 48V FARM CART", "One Battery Powers Bike & Wheelbarrow", "Haul 150 kg of compost or harvest up muddy slopes using the exact swappable 48V pack from Kit 01.", "open-electric-farm-cart-kit.yamesai.workers.dev", 9.5),
                    (IMG_DIR / "farmcart-step-by-step-guide.jpg", "HEAVY-DUTY SAFETY", "Built for Steep Muddy Hills", "Bolted 6–8mm steel torque arms, hold-to-run dead-man lever, 6 km/h walk cap & hill-hold brake.", "Test Slope & Torque Live Online", 9.5),
                    (THUMB_SRC, "ZERO VENDOR LOCK-IN", "Tilt the Live Hill Simulator Free", "Check wheel size (16\" vs 26\"), mud wattage, trips per charge & printable Shopkeeper Cards.", "open-alternative-energy.yamesai.workers.dev", 8.0),
                ],
            ),
            (
                "short-05-rainwater-uvc.mp4",
                (8, 145, 178),
                [
                    (IMG_DIR / "water-5-pieces-overview.jpg", "KIT 05 · UN SDG 6 WATER", "12V Solar Rainwater UV-C Purifier", "5µm dirt + 1µm carbon block + mercury-free 275nm UV-C LED tube on a tiny 20W solar panel.", "open-solar-rainwater-purifier-kit.yamesai.workers.dev", 9.5),
                    (IMG_DIR / "water-step-by-step-guide.jpg", "FAIL-SAFE NC VALVE", "Slams Shut If Anything Fails", "Cloudy water (>1 NTU), fast flow (>2 L/min), or dead UV LED → NC valve locks CLOSED. Always Coliform lab test!", "Not NSF certified — Test Before Drinking", 10.0),
                    (THUMB_SRC, "EN / ES / FR CARDS", "Try the Live UV-C Interlock Sim", "Drag turbidity or unplug UV-C in your browser to watch the safety valve lock shut in real time.", "open-alternative-energy.yamesai.workers.dev", 8.0),
                ],
            ),
        ]

        for filename, col, slides in shorts_cfg:
            specs: List[Tuple[Path, float]] = []
            for idx, (src, badge, head, cap, foot, dur) in enumerate(slides):
                p = tmp / f"{filename}_{idx}.png"
                render_9x16_slide(src, badge, head, cap, foot, p, col)
                specs.append((p, dur))
            assemble_video(specs, OUT_DIR / filename, 1080, 1920)
            print(f"Built {filename}")


if __name__ == "__main__":
    build_all()
