#!/usr/bin/env python3
import argparse, json, math, random, subprocess, time
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
KEYS=('signature','limit','missing_index','inner_index','outer_index','inner_max','outer_max','inner_start','inner_end','outer_start','outer_end','wheel','extra_moduli','pair_space','wheel_visits','in_range','sieve_survivors','gcd_survivors','root_checks','primitive_only')
p=argparse.ArgumentParser();p.add_argument('--metal',action='store_true');args=p.parse_args()
backend='beal-metal' if args.metal else 'beal-screen'
checks=0; gpu=0; cpu=0; hits=0

def run(bin,sig,n,flags):
    p=subprocess.run([str(ROOT/bin),'--signature',*map(str,sig),'--limit',str(n),*flags],capture_output=True,text=True,check=True)
    return [json.loads(l) for l in p.stdout.splitlines()]
def compare(sig,n,*flags):
    global checks,gpu,cpu,hits
    ref=run('beal-big',sig,n,flags)
    modes=['audit','fast'] if args.metal else ['cpu','audit']
    for mode in modes:
        extra=['--gpu-mode',mode]+(['--require-metal'] if args.metal else [])
        rows=run(backend,sig,n,[*flags,*extra])
        assert len(ref)==len(rows)
        for a,b in zip(ref,rows):
            assert all(a[k]==b[k] for k in KEYS), (sig,n,flags,[(k,a[k],b[k]) for k in KEYS if a[k]!=b[k]])
            assert sorted(a['hits'])==sorted(b['hits']),(a,b)
            for x,y,z in b['hits']:
                e,f,g=b['signature']; assert x**e+y**f==z**g<=n
                if b['primitive_only']: assert math.gcd(math.gcd(x,y),z)==1
            s=b['screen']; assert s['mode']==mode and s['batches']==s['gpu_batches']+s['cpu_batches']
            if args.metal: assert not s['fallback'] and s['cpu_batches']==0
            else: assert s['gpu_batches']==0 and s['fallback']==(mode=='audit')
            checks+=1;gpu+=s['gpu_batches'];cpu+=s['cpu_batches'];hits+=len(b['hits'])
    return ref
rng=random.Random(4407)
for sig in [(3,4,13),(3,5,11),(3,5,7),(4,5,7),(5,7,11),(2,2,2),(2,3,4),(3,3,4),(7,7,11),(61,67,71)]+[tuple(rng.randint(2,11) for _ in range(3)) for _ in range(18)]:
    for flags in [[],['--allow-nonprimitive'],['--plain']]:compare(sig,25000,*flags)
# More than one full 256-lane tile and a nonaligned tail.
compare((3,4,5),10**13,'--ordered','--plain','--inner-start','2','--inner-end','520','--outer-start','10','--outer-end','12')
# Huge coordinates with nonaligned residues; all three sign paths.
for sig in [(3,5,7),(3,7,5),(5,7,3),(4,4,5),(7,11,13)]:
    _,i,j=sorted(range(3),key=lambda q:(sig[q],q))
    il=10**30+31;ol=10**20+7;n=max((il+18)**sig[i],(ol+11)**sig[j])*2
    compare(sig,n,'--ordered','--inner-start',str(il),'--inner-end',str(il+18),'--outer-start',str(ol),'--outer-end',str(ol+11))
# Exact >64-bit primitive and nonprimitive positive witnesses.
m=10**40;a,b,c=2*m,m*m-1,m*m+1
flags=['--ordered','--inner-start',str(b-2),'--inner-end',str(b+2),'--outer-start',str(c-2),'--outer-end',str(c+2)]
assert [a,b,c] in compare((2,2,2),(c+2)**2,*flags)[0]['hits']
a=b=2**101;c=2**76
flags=['--ordered','--inner-start',str(b-2),'--inner-end',str(b+2),'--outer-start',str(c-2),'--outer-end',str(c+2)]
assert [a,b,c] in compare((3,3,4),(c+2)**4,*flags,'--allow-nonprimitive')[0]['hits']
assert not compare((3,3,4),(c+2)**4,*flags)[0]['hits']
# The computed interval can be empty, and exact bounds include equality.
compare((3,3,2),9,'--ordered','--inner-start','1','--inner-end','2','--outer-start','1','--outer-end','2')
compare((3,3,2),8,'--ordered','--inner-start','1','--inner-end','2','--outer-start','1','--outer-end','2')
if args.metal: assert gpu>0 and cpu==0
else:
    assert subprocess.run([str(ROOT/backend),'--gpu-mode','audit','--require-metal'],capture_output=True).returncode==2
assert subprocess.run([str(ROOT/backend),'--gpu-mode','invalid'],capture_output=True).returncode==2
print(json.dumps({'status':'PASS','backend':backend,'ordered_mode_comparisons':checks,'gpu_batches':gpu,'cpu_batches':cpu,'positive_control_hits':hits,'actual_metal':args.metal},indent=2))
