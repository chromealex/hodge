# Convert exact AR81 verifier output into GP inputs and check run completeness.
import json,sys,re,ast
from pathlib import Path
if sys.argv[1]=="prepare":
    tables=json.loads(Path(sys.argv[2]).read_text())["tables"]
    qs=[67,23,199,89,263,7,13,17,19,1123]
    assert set(map(str,qs))==set(tables["4"])==set(tables["10"])
    sets=[[tables[j][str(p)] for p in qs] for j in ("4","10")]
    print("read(\"beal-search/ar101-newforms.gp\");")
    print(f"ar101run({int(sys.argv[3])},{qs},{sets[0]},{sets[1]});")
    print("quit();")
else:
    N=int(sys.argv[3]);log=Path(sys.argv[2]).read_text()
    assert "***" not in "\n".join(l for l in log.splitlines() if "Warning" not in l)
    rows=[l for l in log.splitlines() if l.startswith("AR101_COMPLETE ")]
    assert len(rows)==1 and rows[0].startswith(f"AR101_COMPLETE [{N},")
    print(rows[0])
