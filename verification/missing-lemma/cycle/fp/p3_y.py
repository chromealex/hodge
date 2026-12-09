"""P^3 in y-space (y = x^6, Z = X/G: (sum y)^6 = (6 psi)^6 prod y) that are sums of whole eigenspaces of a permutation
sigma in S_6 (eigenvalues = roots of unity of order <= 6). Emit Singular script testing factorization of Lambda cap Z."""
import sys, itertools
p = int(sys.argv[1]); pn, pd = int(sys.argv[2]), int(sys.argv[3])
psi = pn*pow(pd, -1, p) % p; lam = pow(6*psi, 6, p)
gen = next(g for g in range(2, p) if all(pow(g, (p-1)//q, p) != 1 for q in [q for q in range(2, p) if (p-1) % q == 0 and all(q % r for r in range(2, q))]))
def root(n): return pow(gen, (p-1)//n, p)
def partitions(n, mx=None):
    mx = n if mx is None else mx
    if n == 0: yield []; return
    for k in range(min(n, mx), 0, -1):
        for r in partitions(n-k, k): yield [k]+r
def rref(B):
    M=[list(r) for r in B]; rows=len(M); r=0
    for c in range(6):
        pr=next((i for i in range(r,rows) if M[i][c]%p),None)
        if pr is None: continue
        M[r],M[pr]=M[pr],M[r]; iv=pow(M[r][c],-1,p); M[r]=[x*iv%p for x in M[r]]
        for i in range(rows):
            if i!=r and M[i][c]: f=M[i][c]; M[i]=[(a-f*b)%p for a,b in zip(M[i],M[r])]
        r+=1
    return tuple(tuple(x) for x in M)
seen={}
for part in partitions(6):
    cycles=[]; s=0
    for L in part: cycles.append(list(range(s,s+L))); s+=L
    eig={}
    for cyc in cycles:
        L=len(cyc); c=root(L)
        for j in range(L):
            lm=pow(c,j,p); v=[0]*6; iv=pow(lm,-1,p)
            for k,i in enumerate(cyc): v[i]=pow(iv,k,p)
            eig.setdefault(lm,[]).append(v)
    spaces=list(eig.values()); dims=[len(x) for x in spaces]
    # all 4-dim sums of whole eigenspaces, and also 4-dim subspaces = (whole) + a line/plane inside one eigenspace? keep whole only
    for choice in itertools.product([0,1],repeat=len(spaces)):
        if sum(d for d,c in zip(dims,choice) if c)!=4: continue
        B=[v for sp,c in zip(spaces,choice) if c for v in sp]
        seen.setdefault(rref(B),part)
print('// distinct',len(seen),file=sys.stderr)
out=['ring r=%d,(u0,u1,u2,u3),dp;'%p,
'proc chk(matrix B, string tag){ ideal yy; int i; for(i=1;i<=6;i++){ yy[i]=B[1,i]*u0+B[2,i]*u1+B[3,i]*u2+B[4,i]*u3; }',
' poly s=0; poly pr=1; for(i=1;i<=6;i++){ s=s+yy[i]; pr=pr*yy[i]; } poly f=s^6-%d*pr;'%lam,
' list L=factorize(f,2); string t=""; for(i=1;i<=size(L[1]);i++){ t=t+string(deg(L[1][i]))+"^"+string(L[2][i])+" "; } print(tag+" : "+t); }']
for k,(R,part) in enumerate(seen.items()):
    out.append('chk(matrix(ideal(%s),4,6),"%d %s");'%(','.join(str(x) for row in R for x in row),k,''.join(map(str,part))))
out.append('quit;'); print('\n'.join(out))
