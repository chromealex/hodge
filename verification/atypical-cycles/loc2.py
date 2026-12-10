# Fast exhaustive search of "monomial GKM classes" (localization identities) on spaces with N fixed points.
# Same ansatz as gkm.py (f_I = c_I * monomial in all weight-forms, prod f/prod e = const, GKM along edges)
# but: bounded composition generation, per-edge signature hashing, candidate intersection.  Weights may lie in
# F_p images of Q(sqrt5) (p = 1e9+9, 5 is a square).  Output: rigid classes with int f, c = prod u, image rank.
import sys, random, itertools
P=1000000009
S5=None
for a in range(2,P):
    if pow(a,(P-1)//2,P)==P-1: break
def sqrtmod(n):  # Tonelli-Shanks
    n%=P; q,s=P-1,0
    while q%2==0: q//=2; s+=1
    z=a; M,c,t,R=s,pow(z,q,P),pow(n,q,P),pow(n,(q+1)//2,P)
    while t!=1:
        i,tt=0,t
        while tt!=1: tt=tt*tt%P; i+=1
        b=pow(c,1<<(M-i-1),P); M,c,t,R=i,b*b%P,t*b*b%P,R*b%P
    return R
S5=sqrtmod(5); assert S5*S5%P==5
inv=lambda x: pow(x%P,P-2,P)
def lin(v,x): return sum(a*b for a,b in zip(v,x))%P
def norm(v):
    v=[a%P for a in v]; f=next(a for a in v if a); iv=inv(f); return tuple(a*iv%P for a in v)
def comps(n,caps):
    k=len(caps); out=[]; cur=[0]*k
    def r(i,left):
        if i==k-1:
            if left<=caps[i]: cur[i]=left; out.append(tuple(cur))
            return
        for a in range(min(left,caps[i])+1): cur[i]=a; r(i+1,left-a)
    r(0,n); return out
TARGETS={'10^-6 (S1)':inv(10**6),'-8^-6':(-inv(8**6))%P,'-1/(80^3 6^6)':(-inv(80**3*6**6))%P,
         '64/6^6':64*inv(6**6)%P,'-64/27/6^6':(-64*inv(27*6**6))%P,'1/6^6':inv(6**6)}
INTS={'8':8,'-8':P-8,'24rt5':24*S5%P,'-24rt5':(-24*S5)%P,'10':10}
def run(name,m,fixed,edges,seed=1,maxsol=10**7,must=None):
    random.seed(seed)
    L=[];Li={}
    for ws in fixed:
        for w in ws:
            k=norm(w)
            if k not in Li: Li[k]=len(L); L.append(k)
    nL=len(L); nI=len(fixed); n=len(fixed[0])
    tgt=[0]*nL
    for ws in fixed:
        for w in ws: tgt[Li[norm(w)]]+=1
    mons=comps(n,tgt); nm=len(mons)
    okm=[set(range(nm)) for _ in range(nI)]
    if must:
        for i in range(nI):
            req=[Li[norm(w)] for w in must[i]]
            okm[i]={mi for mi in range(nm) if all(mons[mi][a]>0 for a in req)}
    def hyperpts(w):
        pts=[]
        for _ in range(3):
            x=[random.randrange(P) for _ in range(m)]
            k=next(i for i in range(m) if w[i]%P)
            s=sum(w[i]*x[i] for i in range(m) if i!=k)%P
            x[k]=(-s)*inv(w[k])%P; pts.append(x)
        return pts
    def mval(e,x):
        r=1
        for j,k in enumerate(e):
            if k: r=r*pow(lin(L[j],x),k,P)%P
        return r
    nbr={i:[] for i in range(nI)}
    E=[]
    for ei,(I,J,w) in enumerate(edges):
        a=Li[norm(w)]; pts=hyperpts(w)
        vals=[[mval(e,x) for x in pts] for e in mons]
        sig={}; zero=set()
        for mi,v in enumerate(vals):
            if mons[mi][a]>0: zero.add(mi)
            else:
                iv0=inv(v[0]); sig.setdefault((v[1]*iv0%P,v[2]*iv0%P),[]).append(mi)
        key=[None]*nm
        for s,lst in sig.items():
            for mi in lst: key[mi]=s
        E.append((I,J,a,vals,sig,zero,key))
        nbr[I].append((J,ei)); nbr[J].append((I,ei))
    tp=[[random.randrange(P) for _ in range(m)] for _ in range(3)]
    def eI(i,x):
        r=1
        for w in fixed[i]: r=r*lin(w,x)%P
        return r
    ch=[None]*nI; res={}; cnt=[0,0]
    def cands(k):
        S=None
        for (j,ei) in nbr[k]:
            if j>=k or ch[j] is None: continue
            I,J,a,vals,sig,zero,key=E[ei]
            if ch[j] in zero: c=zero
            else: c=set(sig[key[ch[j]]])
            S=c if S is None else S&c
            if not S: return []
        return sorted(okm[k]) if S is None else sorted(S&okm[k])
    def finish():
        cnt[1]+=1
        c=[None]*nI; c[0]=1; st=[0]; comp=1
        while True:
            while st:
                i=st.pop()
                for (j,ei) in nbr[i]:
                    I,J,a,vals,sig,zero,key=E[ei]
                    if ch[i] in zero: continue
                    vi=vals[ch[i]][0]; vj=vals[ch[j]][0]
                    cj=c[i]*vi%P*inv(vj)%P   # c_i m_i = c_j m_j on hyperplane
                    if c[j] is None: c[j]=cj; st.append(j)
                    elif c[j]!=cj: return
            if None in c:   # more than one component: coefficients free -> uniform family, skip
                return
            break
        ints=set()
        for x in tp: ints.add(sum(c[i]*mval(mons[ch[i]],x)%P*inv(eI(i,x)) for i in range(nI))%P)
        if len(ints)!=1: return
        S=ints.pop()
        if S==0: return
        x=tp[0]; cv=1
        for i in range(nI): cv=cv*c[i]%P*mval(mons[ch[i]],x)%P*inv(eI(i,x)*S%P)%P
        # Jacobian rank of log u wrt params
        J=[]
        for i in range(nI):
            row=[0]*m
            for j,k in enumerate(mons[ch[i]]):
                if k:
                    d=inv(lin(L[j],x))
                    for t in range(m): row[t]=(row[t]+k*L[j][t]*d)%P
            for w in fixed[i]:
                d=inv(lin(w,x))
                for t in range(m): row[t]=(row[t]-w[t]*d)%P
            J.append(row)
        rk=rank(J)
        cnt[0]+=1
        res.setdefault((cv,S,rk),[]).append(tuple(ch))
    def rec(k,cs):
        if cnt[1]>maxsol: return
        if k==nI:
            if cs==tgt: finish()
            return
        for mi in cands(k):
            e=mons[mi]
            c2=[x+y for x,y in zip(cs,e)]
            if any(x>y for x,y in zip(c2,tgt)): continue
            ch[k]=mi; rec(k+1,c2); ch[k]=None
    rec(0,[0]*nL)
    print('==',name,'forms',nL,'monomials',nm,'complete',cnt[1],'rigid classes',cnt[0],flush=True)
    for (cv,S,rk),lst in sorted(res.items(),key=lambda t:(-t[0][2],t[0][0])):
        tn=[k for k,v in TARGETS.items() if v==cv]; inn=[k for k,v in INTS.items() if v==S]
        print('   rank',rk,' c=',cv,ratrec(cv),tn,' int=',ratrec(S),inn,' #',len(lst),flush=True)
    return res,mons,L
def rank(M):
    M=[r[:] for r in M]; rk=0; cols=len(M[0])
    for c in range(cols):
        p=next((i for i in range(rk,len(M)) if M[i][c]),None)
        if p is None: continue
        M[rk],M[p]=M[p],M[rk]; iv=inv(M[rk][c])
        for i in range(len(M)):
            if i!=rk and M[i][c]:
                f=M[i][c]*iv%P; M[i]=[(a-f*b)%P for a,b in zip(M[i],M[rk])]
        rk+=1
    return rk
def ratrec(a):
    r0,r1=P,a%P; s0,s1=0,1
    while r1*r1*2>P: q=r0//r1; r0,r1=r1,r0-q*r1; s0,s1=s1,s0-q*s1
    if s1==0: return None
    from fractions import Fraction
    f=Fraction(r1,s1)
    return str(f) if (f.numerator*inv(f.denominator)-a)%P==0 else '?'
# ---------------- spaces ----------------
def p5(V):
    m=len(V[0]); d=lambda i,j:[V[j][k]-V[i][k] for k in range(m)]
    return m,[[d(i,j) for j in range(6) if j!=i] for i in range(6)],[(i,j,d(i,j)) for i in range(6) for j in range(i+1,6)]
def gr24():
    def d(a,b): v=[0]*4; v[a]+=1; v[b]-=1; return v
    FP=[frozenset(p) for p in itertools.combinations(range(4),2)]
    fixed=[[d(j,i) for i in I for j in range(4) if j not in I] for I in FP]
    edges=[]
    for ii,I in enumerate(FP):
        for a_ in I:
            for b in range(4):
                if b in I: continue
                J=frozenset(set(I)-{a_}|{b}); jj=FP.index(J)
                if ii<jj: edges.append((ii,jj,d(a_,b)))
    return 4,fixed,edges
def q5():
    # Q^5 in P^6, weights +-x_i (i=1..3) and 0; fixed points +-x_i
    pts=[(1,0),(1,1),(1,2),(-1,0),(-1,1),(-1,2)]
    def w(p): v=[0]*3; v[p[1]]=p[0]; return v
    fixed=[]
    for p in pts:
        ws=[[a-b for a,b in zip(w(q),w(p))] for q in pts if q!=p and q!=(-p[0],p[1])]
        ws.append([-a for a in w(p)]); fixed.append(ws)
    edges=[(i,j,[a-b for a,b in zip(w(pts[j]),w(pts[i]))]) for i in range(6) for j in range(i+1,6) if pts[i][1]!=pts[j][1]]
    return 3,fixed,edges
def pentpyr(h=1):
    t=(S5-1)*inv(2)%P   # 2cos72
    v=[(1,0)]
    for _ in range(4): x,y=v[-1]; v.append(((-y)%P,(x+t*y)%P))
    V=[[x,y,0] for (x,y) in v]+[[0,0,h]]
    return p5(V)
CONF={
 'octahedron':[[1,0,0],[0,1,0],[0,0,1],[-1,0,0],[0,-1,0],[0,0,-1]],
 'prism':[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,0,1],[0,1,1]],
 'prism_reg':[[1,0,0],[0,1,0],[-1,-1,0],[1,0,1],[0,1,1],[-1,-1,1]],
 'A3pts':[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[2,0,0],[0,0,1]],
 'cube6':[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1]],
 'cube6b':[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1]],
 'simplex+':[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,1,1],[-1,-1,-1]],
 'oct_stretch':[[2,0,0],[0,1,0],[0,0,1],[-2,0,0],[0,-1,0],[0,0,-1]],
 'trig_antiprism2':[[1,0,0],[0,1,0],[-1,-1,0],[-1,0,1],[0,-1,1],[1,1,1]],
 'A2+A2':[[1,0,0],[0,1,0],[-1,-1,0],[0,0,1],[1,0,1],[0,1,1]],
}
if __name__=='__main__' and sys.argv[1]!='gold':
    for nmx in sys.argv[1].split(','):
        if nmx=='gr24': m,f,e=gr24()
        elif nmx=='q5': m,f,e=q5()
        elif nmx.startswith('pentpyr'): m,f,e=pentpyr()
        else: m,f,e=p5(CONF[nmx])
        run(nmx,m,f,e)
def runlit(s):
    import ast
    V=ast.literal_eval(s); m,f,e=p5(V); return run('P5 '+s,m,f,e)

def gr2n_support(n,S):
    """Gr(2,n), class supported on fixed points S (list of 2-subsets)."""
    def d(a,b): v=[0]*n; v[a]+=1; v[b]-=1; return v
    S=[frozenset(x) for x in S]
    fixed=[[d(j,i) for i in I for j in range(n) if j not in I] for I in S]
    edges=[]; must=[[] for _ in S]
    for ii,I in enumerate(S):
        for a_ in I:
            for b in range(n):
                if b in I: continue
                J=frozenset(set(I)-{a_}|{b})
                if J in S:
                    jj=S.index(J)
                    if ii<jj: edges.append((ii,jj,d(a_,b)))
                else: must[ii].append(d(a_,b))
    return n,fixed,edges,must
PHI=(1+S5)*inv(2)%P
GOLD={
 'ico6':[[0,1,PHI],[0,P-1,PHI],[1,PHI,0],[P-1,PHI,0],[PHI,0,1],[PHI,0,P-1]],
 'ico6b':[[0,1,PHI],[0,P-1,PHI],[1,PHI,0],[P-1,PHI,0],[PHI,0,1],[(P-PHI)%P,0,1]],
 'goldprism':[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[PHI,0,1],[0,PHI,1]],
 'goldcube':[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,PHI,0],[PHI,0,1]],
 'pent+pt':None,
}
if __name__=='__main__' and sys.argv[1]=='gold':
    for k in sys.argv[2].split(','):
        m,f,e=p5(GOLD[k]); run('P5 '+k,m,f,e)
