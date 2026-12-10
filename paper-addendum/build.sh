#!/bin/sh
# Builds a PREVIEW of the revised manuscripta paper: submitted text + Theorem C in the introduction
# + Part III (part-atlas.tex) before "Remarks and questions". The submitted file is not modified.
set -e
cd "$(dirname "$0")"
SRC=../submissions/manuscripta-dwork/dwork-hodge-manuscripta.tex
mkdir -p build
python3 - "$SRC" <<'PY'
import sys
s = open(sys.argv[1]).read()
part = open('part-atlas.tex').read(); bib = open('bib-additions.tex').read(); intro = open('intro-thmC.tex').read()
anchor = '\\emph{Explicit generators} (Sections'
for a in ['\\section{Remarks and questions}', '\\end{thebibliography}', anchor]:
    assert s.count(a) == 1, a
s = s.replace(anchor, intro + anchor, 1)
s = s.replace('\\section{Remarks and questions}', part + '\n\\section{Remarks and questions}', 1)
s = s.replace('\\end{thebibliography}', bib + '\\end{thebibliography}', 1)
open('build/dwork-hodge-revised-preview.tex', 'w').write(s)
PY
cd build
if command -v tectonic >/dev/null 2>&1; then tectonic dwork-hodge-revised-preview.tex
else pdflatex -interaction=nonstopmode dwork-hodge-revised-preview.tex >/dev/null; pdflatex -interaction=nonstopmode dwork-hodge-revised-preview.tex | grep -i "undefined\|warning.*ref\|Output written"; fi
