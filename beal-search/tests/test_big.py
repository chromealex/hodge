import json
import math
from pathlib import Path
import random
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
KEYS = ('pair_space', 'wheel_visits', 'in_range', 'sieve_survivors', 'gcd_survivors', 'root_checks')
CHECKS = []

def run(binary, sig, n, *flags):
    p = subprocess.run([str(ROOT / binary), '--signature', *map(str, sig), '--limit', str(n), *flags],
                       check=True, capture_output=True, text=True)
    return [json.loads(s) for s in p.stdout.splitlines()]

def hits(r):
    return {tuple(h) for h in r['hits']}

def root(n, e):
    lo, hi = 0, 1 << ((n.bit_length() + e - 1) // e)
    while lo < hi:
        m = (lo + hi + 1) // 2
        if m**e <= n: lo = m
        else: hi = m-1
    return lo

def oracle(sig, n, il, ih, ol, oh, nonprimitive):
    k,i,j = sorted(range(3), key=lambda q:(sig[q],q))
    out = set()
    for a in range(ol,oh+1):
        for b in range(il,ih+1):
            v,w = b**sig[i],a**sig[j]
            d = v+w if k==2 else (v-w if i==2 else w-v)
            if not 1<=d<=n: continue
            c = root(d,sig[k])
            if c**sig[k]!=d: continue
            bs=[0,0,0];bs[k],bs[i],bs[j]=c,b,a
            if sig[0]==sig[1] and bs[0]>bs[1]: continue
            if not nonprimitive and math.gcd(math.gcd(*bs[:2]),bs[2])!=1: continue
            out.add(tuple(bs))
    return out

def window(sig,n,il,ih,ol,oh,nonprimitive=False):
    flags=['--ordered','--inner-start',str(il),'--inner-end',str(ih),'--outer-start',str(ol),'--outer-end',str(oh)]
    if nonprimitive:flags.append('--allow-nonprimitive')
    r=run('beal-big',sig,n,*flags)[0]
    plain=run('beal-big',sig,n,*flags,'--plain')[0]
    expected=oracle(sig,n,il,ih,ol,oh,nonprimitive)
    assert hits(r)==hits(plain)==expected,(sig,n,expected,hits(r))
    assert int(r['pair_space'])==(ih-il+1)*(oh-ol+1)
    assert r['arithmetic']=='cpp_int' and (r['inner_start'],r['inner_end'],r['outer_start'],r['outer_end'])==(il,ih,ol,oh)
    return expected

rng=random.Random(3107)
count=0
for sig in [(3,4,13),(3,5,11),(3,5,7),(2,2,2),(2,3,4),(3,3,4),(4,5,7),(7,7,11)]+[tuple(rng.randint(2,13) for _ in range(3)) for _ in range(16)]:
    for flags in [[],['--allow-nonprimitive'],['--plain']]:
        for a,b in zip(run('beal',sig,25000,*flags),run('beal-big',sig,25000,*flags),strict=True):
            assert a['signature']==b['signature'] and hits(a)==hits(b)
            for k in KEYS+('wheel','extra_moduli','inner_max','outer_max','outer_start','outer_end'):
                assert a[k]==b[k],(sig,k,a[k],b[k])
            count+=1
CHECKS.append('fixed-width parity, including unfiltered path')
# A primitive Pythagorean triple has bases beyond uint64 and powers beyond 10^160.
m=10**40; a,b,c=2*m,m*m-1,m*m+1
assert (a,b,c) in window((2,2,2),(c+2)**2,b-2,b+2,c-2,c+2)
CHECKS.append('primitive positive control with >64-bit bases and >128-bit powers')
# Nonprimitive exact Beal-shaped equality: 2^(3*101)+2^(3*101)=2^(4*76).
a,b,c=2**101,2**101,2**76
assert (a,b,c) in window((3,3,4),(c+3)**4,b-3,b+3,c-3,c+3,True)
assert not window((3,3,4),c**4,b,b,c,c)
CHECKS.append('large nonprimitive hit, primitive rejection')
# Base 1 and exact upper-bound inclusion.
assert (1,2,3) in window((3,3,2),9,1,1,1,2)
# Here missing RHS (index 2); ties follow original coordinate index.
assert not window((3,3,2),8,1,1,1,2)
CHECKS.append('base one and inclusive limit')
# Test all sign/orientation paths with huge, non-wheel-aligned starting offsets.
for sig in [(3,5,7),(3,7,5),(5,7,3),(4,4,5),(7,11,13),(13,11,7)]:
    k,i,j=sorted(range(3),key=lambda q:(sig[q],q))
    for _ in range(3):
        il=10**25+rng.randrange(100000);ol=10**20+rng.randrange(100000)
        n=max((il+8)**sig[i],(ol+6)**sig[j])*2
        window(sig,n,il,il+8,ol,ol+6)
CHECKS.append('18 independent large-window oracles')
# Dispatcher persists exact huge endpoints and identifies window-only coverage.
with tempfile.TemporaryDirectory() as d:
    m=10**30; a,b,c=2*m,m*m-1,m*m+1
    cmd=[sys.executable,str(ROOT/'dispatch.py'),'--big','--ordered','--signature','2','2','2','--limit',str((c+2)**2),'--inner-start',str(b-2),'--inner-end',str(b+2),'--outer-start',str(c-2),'--outer-end',str(c+2),'--run-dir',d,'--workers','2','--shard-size','2']
    def dispatch(*args,code=0):
        p=subprocess.run(cmd+list(args),capture_output=True,text=True)
        assert p.returncode==code,(p.returncode,p.stdout,p.stderr)
        return json.loads(p.stdout) if p.stdout else p.stderr
    partial=dispatch('--max-new-shards','1',code=3)
    assert partial['shards_complete']==1 and partial['coverage']=='WINDOW'
    full=dispatch(); assert full['status']=='COMPLETE' and full['resumed_shards']==1 and full['shards_total']==3
    assert [2,2,2,a,b,c] in full['hits'] and not full['counterexamples'] and full['counters']['pair_space']=='25'
    verify=dispatch('--verify-only');assert verify['new_shards']==0 and verify['hits']==full['hits']
    dispatch('--inner-start',str(b),code=2)
CHECKS.append('big dispatcher window, resume, verify and identity')
for flags in [('--limit','0'),('--signature','2','3','1022'),('--inner-start','0'),('--inner-start','2'),('--ordered','--inner-start','9','--inner-end','2'),('--ordered','--outer-end','99999999999999999999999')]:
    assert subprocess.run([str(ROOT/'beal-big'),*flags],capture_output=True).returncode==2
CHECKS.append('six invalid-input cases')
print(json.dumps({'status':'PASS','differential_runs':count,'large_window_oracles':18,'checks':CHECKS},indent=2))
