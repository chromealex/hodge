#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if [[ $(uname -s) != Darwin ]]; then
    echo 'Metal acceptance requires macOS and a real Metal device.' >&2
    exit 2
fi
if [[ $# != 1 ]]; then
    echo 'Usage: bash run_metal_acceptance.sh /absolute/path/to/new-output-directory' >&2
    exit 2
fi
out=$1
if [[ "$out" != /* || -e "$out" ]]; then
    echo 'Use a new absolute output directory to avoid mixing previous checkpoints.' >&2
    exit 2
fi
mkdir -p "$out"
if command -v brew >/dev/null 2>&1 && brew --prefix boost >/dev/null 2>&1; then
    export CPPFLAGS="${CPPFLAGS:-} -I$(brew --prefix boost)/include"
fi
# Rebuild to bind the test to the current source, not a stale local binary.
make -B CXX="$(xcrun --find clang++)" test-screen test-metal | tee "$out/parity.log"
# One bounded search through the real checkpoint dispatcher, in default audit mode.
for binary in beal-big beal-metal; do
    python3 dispatch.py --big --binary "./$binary" --signature 3 5 11 --limit 100000000000000000000000 --shard-size 32 --workers 2 --run-dir "$out/$binary" > "$out/$binary.json"
    python3 dispatch.py --big --binary "./$binary" --signature 3 5 11 --limit 100000000000000000000000 --shard-size 32 --workers 2 --run-dir "$out/$binary" --verify-only > "$out/$binary-verify.json"
done
python3 - "$out" <<'PY' | tee "$out/acceptance.json"
import json,sys
from pathlib import Path
p=Path(sys.argv[1])
load=lambda name:json.loads((p/name).read_text())
a,b=load('beal-big.json'),load('beal-metal.json')
for s in (a,b,load('beal-big-verify.json'),load('beal-metal-verify.json')):
    assert s['status']=='COMPLETE' and s['shards_total']==s['shards_complete']
    assert s['coverage']=='FULL_BOUNDED_SIGNATURES'
assert a['counters']==b['counters'] and a['hits']==b['hits'] and a['counterexamples']==b['counterexamples']
assert load('beal-metal-verify.json')['new_shards']==0
rows=[json.loads(f.read_text())['row'] for f in (p/'beal-metal').glob('shard-*.json')]
assert len(rows)==b['shards_total']
screens=[r['screen'] for r in rows]
assert all(s['mode']=='audit' and not s['fallback'] and s['cpu_batches']==0 for s in screens)
gpu=sum(s['gpu_batches'] for s in screens)
assert gpu>0
print(json.dumps({'status':'PASS','actual_metal':True,'gpu_batches':gpu,'shards':len(rows),'counters':b['counters'],'counterexamples':b['counterexamples']},indent=2))
PY
