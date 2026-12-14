#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
HTML_PATH="$ROOT_DIR/audit/tpr-audit-report.html"
PDF_PATH="$ROOT_DIR/TPR-Concrete-Coatings-Digital-Audit-Blueprint-AI.pdf"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

"$CHROME" \
  --headless=new \
  --disable-gpu \
  --no-pdf-header-footer \
  --virtual-time-budget=5000 \
  --print-to-pdf="$PDF_PATH" \
  "file://$HTML_PATH"

python3 - "$PDF_PATH" <<'PY'
import re, sys
path = sys.argv[1]
data = open(path, 'rb').read()
pages = re.findall(rb'/Type\s*/Page\b(?!s)', data)
print(f"Rendered {path} ({len(data):,} bytes, {len(pages)} pages)")
if len(pages) != 3:
    raise SystemExit(f"Expected 3 pages, got {len(pages)}")
PY
