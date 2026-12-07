import itertools, json, math, pathlib, random, subprocess
ROOT = pathlib.Path(__file__).resolve().parents[1]
BIN = ROOT / 'beal'
def run(sig, n, *args):
    p = subprocess.run([str(BIN), '--limit', str(n), '--signature', *map(str,sig), *args], check=True, text=True, capture_output=True)
    return [json.loads(x) for x in p.stdout.splitlines()]
def expected(sig,n,nonprimitive=False):
    arrays=[]
    for e in sig:
        a={}; b=1
        while b**e<=n:
            a[b**e]=b; b+=1
        arrays.append(a)
    out=set()
    for va,a in arrays[0].items():
        for vb,b in arrays[1].items():
            c=arrays[2].get(va+vb)
            if c is None or (sig[0]==sig[1] and a>b): continue
            if nonprimitive or math.gcd(math.gcd(a,b),c)==1:out.add((a,b,c))
    return out

def hits(row):return {tuple(h) for h in row['hits']}
count=0
rng=random.Random(20261208)
for sig in [(3,4,13),(3,5,11),(4,5,7),(3,5,7),(2,3,7),(2,2,2),(3,3,4),(5,5,5),(5,7,11),(7,11,13),(2,4,5),(3,3,3),(3,3,2),(2,5,4)]+[tuple(rng.randint(2,9) for _ in range(3)) for _ in range(12)]:
    for nonprimitive in (False,True):
        n=10000 if nonprimitive else 25000
        opts=['--allow-nonprimitive'] if nonprimitive else []
        rows=run(sig,n,*opts)
        for row in rows:
            e=row['signature']; expect=expected(e,n,nonprimitive)
            assert hits(row)==expect,(e,n,opts,hits(row),expect)
            plain=run(e,n,'--ordered','--plain',*opts)[0]
            assert hits(plain)==expect
            assert int(row['wheel_visits'])<=int(row['pair_space'])
            assert int(row['root_checks'])<=int(row['wheel_visits'])
            assert row['root_checks']==row['gcd_survivors']
            count+=1
# Positive primitive controls (exponent 2 is deliberately allowed by the kernel).
assert (7,2,3) in hits(run((2,5,4),81,'--ordered')[0])
assert (2,2,2) in hits(run((3,3,4),16,'--ordered','--allow-nonprimitive')[0])
assert not hits(run((3,3,4),16,'--ordered')[0])
# Base 1 is in scope, with exact boundary tests.
assert (1,2,3) in hits(run((3,3,2),9,'--ordered')[0])
assert not hits(run((3,3,2),8,'--ordered')[0])
# Split a job into adjacent shards; union must match an unsplit run, no duplicates.
base=run((2,3,4),100000,'--ordered','--allow-nonprimitive')[0]
last=int(base['outer_max']); split=last//2
left=run((2,3,4),100000,'--ordered','--allow-nonprimitive','--outer-end',str(split))[0]
right=run((2,3,4),100000,'--ordered','--allow-nonprimitive','--outer-start',str(split+1))[0]
assert hits(left).isdisjoint(hits(right)) and hits(left)|hits(right)==hits(base)
for key in ('pair_space','wheel_visits','in_range','sieve_survivors','gcd_survivors','root_checks'):
    assert int(left[key])+int(right[key])==int(base[key]),key
# Exercise the exact arithmetic at 10^36 with only tiny high-exponent ranges.
for row in run((61,67,71),10**36):
    e=row['signature']; assert hits(row)==expected(e,10**36)
# A positive near-limit control exercises large exact powers (not a Beal counterexample).
assert (2,2,2) in hits(run((118,118,119),10**36,'--ordered','--allow-nonprimitive')[0])
assert (2,2,2**59) in hits(run((117,117,2),10**36,'--ordered','--allow-nonprimitive')[0])
# No invalid numeric inputs accepted.
for args in (['--limit','0'],['--limit',str(10**36+1)],['--signature','0','3','3'],['--outer-start','0'],['--outer-start','5','--outer-end','4']):
    assert subprocess.run([str(BIN),*args],capture_output=True).returncode==2
print(json.dumps({'status':'PASS','differential_signature_runs':count,'positive_controls':3,'boundary_tests':2,'sharding':'PASS','uint128_boundary':'PASS','large_positive_controls':2,'invalid_input_cases':5},indent=2))
