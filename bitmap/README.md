# Bitmap manifest builder

Run from the repository root:

```bash
python tools/build_bitmap_manifest.py
```

The builder reads the 32 HTML paths listed in `PYQ-EXAM-TEST/exam-index.json`
and the six existing JSON question sources. It writes `bitmap/manifest.json`.

- One `SWSS-BM-xxxxx` ID is assigned per source test/file.
- Each question occurrence gets its own `SWSS-QP-xxxxxx` position.
- Duplicate question text is intentionally retained.
- Existing positions are retained when the previous manifest exists.
- Source HTML/JSON files are read-only; they are never rewritten.
- The tool reports the actual extracted count and does not pretend the target
  12,407 has been reached if the sources yield a different count.

Review the generated manifest and the reported count before importing anything
into Supabase. This script does not connect to Supabase or upload data.
