#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
HTML_FILE="${SCRIPT_DIR}/tpr-audit-report.html"
OUT_PDF="${PROJECT_ROOT}/TPR-Concrete-Coatings-Digital-Audit-Blueprint-AI.pdf"
CHROME_BIN="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

if [[ ! -x "${CHROME_BIN}" ]]; then
  echo "Error: Google Chrome not found at ${CHROME_BIN}" >&2
  exit 1
fi

"${CHROME_BIN}" \
  --headless=new \
  --disable-gpu \
  --no-pdf-header-footer \
  --virtual-time-budget=5000 \
  --print-to-pdf="${OUT_PDF}" \
  "file://${HTML_FILE}"

python3 - "${OUT_PDF}" <<'PY'
import re, sys, os
pdf_path = sys.argv[1]
data = open(pdf_path, "rb").read()
pages = re.findall(rb"/Type\s*/Page\b(?!s)", data)
print(f"Rendered {pdf_path} ({os.path.getsize(pdf_path)} bytes, {len(pages)} pages)")
PY
