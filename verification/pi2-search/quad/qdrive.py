import sys, os, json, subprocess, time
from math import comb, isqrt, sqrt
sys.path.insert(0,'..')
from seqs import load_ops, series
from scan import normalize
from qcands import squarefree, fund_unit
from qcands2 import gen
from qsc import sqrt_mod_p2, hensel
OPS={o['new_number']:o for o in load_ops()}
META={m['id']:m for m in json.load(open('../inputs/meta.json'))}
def bseq(opid,N=200):
    c=META[opid]['c']; a=series(OPS[opid]['operator'],N)
    return [comb(2*n,n)*int(a[n]*c**n) for n in range(N)], META[opid]['r']
def primes_for(d):
    ps=[];prod=1
    for p in range(29,400):
        if any(p%q==0 for q in range(2,isqrt(p)+1)) or d%p==0: continue
        if sqrt_mod_p2(d,p) is None: continue
        if prod*p*p>10**36: break
        ps.append(p); prod*=p*p
    return ps
def opinput(b, r, d, kmax, ratio):
    x,y,den=fund_unit(d); Nm=(x*x-d*y*y)//(den*den)
    ps=primes_for(d)
    lines=[f"{len(ps)} {r*1.0001:.12e} {r/ratio:.12e}"]
    ss=[]
    for p in ps:
        M=p*p; s=hensel(d,p,sqrt_mod_p2(d,p)); ss.append(s)
        lines.append(f"{p} {s}")
        for k in range(3): lines.append(' '.join(str((n**k*b[n])%M) for n in range(p)))
    us=[]
    eps=(x+y*sqrt(d))/den
    for k in range(1,kmax+1):
        for mult in ('1','w'):
            mval=eps**(-k)*(sqrt(d) if mult=='w' else 1)
            row=[]
            for p,s in zip(ps,ss):
                M=p*p
                e=(x-y*s)*pow(den,-1,M)%M*(Nm%M)%M   # epsbar*N(eps) = eps^{-1}
                U=pow(e,k,M)*(s if mult=='w' else 1)%M
                row.append(U)
            us.append(f"{k} {mult} {mval:.15e} "+' '.join(map(str,row)))
    lines.append(str(len(us))); lines+=us
    return '\n'.join(lines)+'\n'
def run(opid, d, kmax=30, ratio=1e6, thr=0.62, numsf='qnums.txt', densdir='qdens'):
    b,r=bseq(opid)
    inp=opinput(b,r,d,kmax,ratio)
    pr=subprocess.run(['./qlat',str(thr),numsf,f'{densdir}/{d}.txt'],input=inp,capture_output=True,text=True)
    return pr.stdout.strip().splitlines(), pr.stderr.strip()
def mkdens(dmax, H):
    os.makedirs('qdens',exist_ok=True)
    for d in range(2,dmax+1):
        if not squarefree(d): continue
        P=tuple(sorted(set([2,3,5,7]+[q for q in range(2,d+1) if d%q==0 and all(q%t for t in range(2,q))])))
        D=gen(H,P); open(f'qdens/{d}.txt','w').write(f"{len(D)}\n"+' '.join(map(str,D))+'\n')
if __name__=='__main__':
    if sys.argv[1]=='mk':
        mkdens(int(sys.argv[2]), int(float(sys.argv[3])))
        N=gen(int(sys.argv[4]),(2,3,5,7)); open('qnums.txt','w').write(f"{len(N)}\n"+' '.join(map(str,N))+'\n')
    else:
        opid=sys.argv[1]; d=int(sys.argv[2])
        t=time.time(); h,e=run(opid,d); print(opid,d,e,round(time.time()-t,1)); print('\n'.join(h))
