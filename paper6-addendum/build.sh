#!/bin/sh
# Builds a PREVIEW of the revised paper: submitted JNT text + sec-tate.tex inserted before "Conclusion".
# The submitted file submissions/jnt-cm/cm-fixed-point-jnt.tex is not modified.
set -e
cd "$(dirname "$0")"
SRC=../submissions/jnt-cm/cm-fixed-point-jnt.tex
mkdir -p build
python3 - "$SRC" <<'PY'
import sys
s = open(sys.argv[1]).read()
sec = open('sec-tate.tex').read(); bib = open('bib-additions.tex').read()
assert '\\section{Conclusion}' in s and '\\end{thebibliography}' in s
s = s.replace('\\section{Conclusion}', sec + '\n\\section{Conclusion}', 1)
s = s.replace('\\end{thebibliography}', bib + '\\end{thebibliography}', 1)
open('build/cm-fixed-point-revised-preview.tex', 'w').write(s)
PY
cd build && ${TECTONIC:-tectonic} cm-fixed-point-revised-preview.tex
