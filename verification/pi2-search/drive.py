import sys, json, os, subprocess, time
from math import comb
from fractions import Fraction
from seqs import series, load_ops
from scan import normalize, smooth
PR=[29,31,37,41,43,47,53,59]
NUMS=smooth(1000,[2,3,5,7,11,13]); DENS=smooth(10**12,[2,3,5,7,11,13])
def prep(o, mult='c2'):
    a=series(o['operator'],420)
    c,ai=normalize(a[:70])
    if ai is None: return None
    a=[x*c**n for n,x in enumerate(a)]
    rr=[abs(a[n]/a[n+1]) for n in range(395,419) if a[n+1]!=0]
    r=float(min(rr)) if rr else 1e-3
    if mult=='c2': b=[comb(2*n,n)*a[n] for n in range(70)]; r=r/4
    else: b=[a[n] for n in range(70)]
    return c,[int(x) for x in b],r
def opinput(b, r, ratio=1e6):
    s=[f"{len(PR)} {r*1.0001:.12e} {r/ratio:.12e}"]
    for p in PR:
        M=p*p; s.append(str(p))
        for k in range(3): s.append(' '.join(str((n**k*b[n])%M) for n in range(p)))
    return '\n'.join(s)+'\n'
def run(b, r, thr=0.6, ratio=1e6):
    s=[f"{len(PR)} {r*1.0001:.12e} {r/ratio:.12e}"]
    for p in PR:
        M=p*p; s.append(str(p))
        for k in range(3): s.append(' '.join(str((n**k*b[n])%M) for n in range(p)))
    pr=subprocess.run(['./sclat',str(thr),'nums.txt','dens.txt'],input='\n'.join(s),capture_output=True,text=True)
    hits=[l.split() for l in pr.stdout.splitlines()]
    return hits, pr.stderr.strip()
if __name__=='__main__':
    mult=sys.argv[1]; sel=sys.argv[2]; out=sys.argv[3]
    ops=load_ops()
    done=set()
    if os.path.exists(out):
        for l in open(out): done.add(json.loads(l)['id'])
    for o in ops:
        if sel!='all' and o['new_number'] not in sel.split(',') and str(o['aesz']) not in sel.split(','): continue
        if o['new_number'] in done: continue
        t=time.time()
        P=prep(o,mult)
        if P is None: res={'id':o['new_number'],'err':'nonint'}
        else:
            c,b,r=P; hits,err=run(b,r)
            res={'id':o['new_number'],'aesz':o['aesz'],'c':c,'r':r,'hits':hits,'info':err}
        res['t']=round(time.time()-t,1)
        print(json.dumps(res),flush=True)
        with open(out,'a') as f: f.write(json.dumps(res)+'\n')
