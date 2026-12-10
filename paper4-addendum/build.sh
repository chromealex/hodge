#!/bin/sh
# Builds a PREVIEW of the revised ExpMath paper: submitted text + sec-eightfolds.tex before "Scope",
# AI tool version named. The submitted file is not modified.
set -e
cd "$(dirname "$0")"
SRC=../submissions/expmath-sixfolds/sixfolds-expmath.tex
mkdir -p build
python3 - "$SRC" <<'PY'
import sys
s = open(sys.argv[1]).read()
sec = open('sec-eightfolds.tex').read()
assert s.count('\\section{Scope}') == 1
s = s.replace('\\section{Scope}', sec + '\n\\section{Scope}', 1)
s = s.replace('Claude, Anthropic', 'Claude Opus 5.5, Anthropic')
open('build/sixfolds-revised-preview.tex', 'w').write(s)
PY
cd build
if command -v tectonic >/dev/null 2>&1; then tectonic sixfolds-revised-preview.tex
else pdflatex -interaction=nonstopmode sixfolds-revised-preview.tex >/dev/null; pdflatex -interaction=nonstopmode sixfolds-revised-preview.tex | grep -i "undefined\|warning.*ref\|Output written"; fi
