"""YouTube research for a coding problem.

  (needs yt-dlp and youtube-transcript-api; see references/research.md, Setup)
  python research.py search "two sum leetcode" [-n 10]
  python research.py video <url-or-id>        details, chapters and a timestamped transcript
"""
import argparse
import re
import sys

try:
    from yt_dlp import YoutubeDL
    import youtube_transcript_api  # noqa: F401
except ImportError as missing:
    sys.exit(f"missing Python package: {missing.name}. "
             "Set up a temporary environment (references/research.md, Setup) and run this script with its python.")


def search(query, count):
    with YoutubeDL({"quiet": True, "extract_flat": True}) as y:
        found = y.extract_info(f"ytsearch{count}:{query}", download=False)["entries"]
    for e in sorted(found, key=lambda e: e.get("view_count") or 0, reverse=True):
        minutes = (e.get("duration") or 0) / 60
        print(f"{e.get('view_count') or 0:>11,} views {minutes:5.1f} min  {e['id']}  {e.get('channel')} | {e['title']}")


def video(ref):
    from youtube_transcript_api import YouTubeTranscriptApi

    match = re.search(r"(?:v=|youtu\.be/|shorts/)([\w-]{11})", ref)
    vid = match.group(1) if match else ref
    try:
        with YoutubeDL({"quiet": True, "skip_download": True}) as y:
            m = y.extract_info(f"https://www.youtube.com/watch?v={vid}", download=False)
        for key in ("title", "channel", "view_count", "like_count", "duration", "upload_date"):
            print(f"{key}: {m.get(key)}")
        for c in m.get("chapters") or []:
            print(f"chapter {int(c['start_time'])}s {c['title']}")
    except Exception as error:  # details are optional; the transcript matters most
        print("details unavailable:", error)
    api = YouTubeTranscriptApi()
    try:
        transcript = api.fetch(vid, languages=["en", "en-US", "en-GB", "en-IN"])
    except Exception:
        transcript = next(iter(api.list(vid))).fetch()
    lines = list(transcript.snippets)
    words = sum(len(s.text.split()) for s in lines)
    span = (lines[-1].start + lines[-1].duration) / 60
    print(f"language {transcript.language_code}, {words} words, about {words / span:.0f} words/min\n")
    chunk, start = [], 0.0
    for s in lines:
        if chunk and s.start - start >= 20:
            print(f"[{int(start // 60)}:{int(start % 60):02d}]", " ".join(chunk))
            chunk, start = [], s.start
        chunk.append(s.text.replace("\n", " "))
    print(f"[{int(start // 60)}:{int(start % 60):02d}]", " ".join(chunk))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    s = sub.add_parser("search")
    s.add_argument("query")
    s.add_argument("-n", type=int, default=10)
    sub.add_parser("video").add_argument("ref")
    args = parser.parse_args()
    search(args.query, args.n) if args.command == "search" else video(args.ref)
