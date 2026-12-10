# Generic localization-surface search.  GKM space M (dim n, fixed points I with tangent weights e_I = prod of linear
# forms in parameters), equivariant degree-n classes f with f_I = c_I * monomial in allowed forms L, such that
# prod f_I / prod e_I is constant (exponent match).  Then sum_I f_I/e_I = int f (constant) and u_I = f_I/(e_I int f)
# satisfy sum u = 1, prod u = c  ->  surface in the sextic torus Z_c if the parameter space mod scaling is 2-dim.
import itertools, random, sys
from fractions import Fraction
P=2**61-1
def ratrec(a):
    r0,r1=P,a%P; s0,s1=0,1
    while r1*r1*2>P: q=r0//r1; r0,r1=r1,r0-q*r1; s0,s1=s1,s0-q*s1
    if s1==0: return None
    f=Fraction(r1,s1); return f if (f.numerator*pow(f.denominator,-1,P)-a)%P==0 else None
def lin(v,x): return sum(a*b for a,b in zip(v,x))%P
def norm(v):
    v=[a%P for a in v]; f=next(a for a in v if a); iv=pow(f,P-2,P); return tuple(a*iv%P for a in v), f
def run(name, m, fixed, edges, extra=(), n=None, seed=1):
    """fixed: list of tangent-weight lists (each weight = coefficient vector of length m); edges: (I,J,weight)."""
    random.seed(seed)
    L=[]; Lidx={}
    def addform(v):
        k,_=norm(v)
        if k not in Lidx: Lidx[k]=len(L); L.append(k)
        return Lidx[k]
    for ws in fixed:
        for w in ws: addform(w)
    for w in extra: addform(w)
    nL=len(L); nI=len(fixed); n=n or len(fixed[0])
    # exponent target: prod e_I in terms of L (up to constant)
    tgt=[0]*nL
    for ws in fixed:
        for w in ws: tgt[Lidx[norm(w)[0]]]+=1
    mons=[e for e in itertools.product(range(n+1),repeat=nL) if sum(e)==n and all(a<=b for a,b in zip(e,tgt))]
    # substitution points on each edge hyperplane
    def hyperpts(w):
        pts=[]
        for _ in range(3):
            x=[random.randrange(P) for _ in range(m)]
            k=next(i for i in range(m) if w[i]%P)
            s=sum(w[i]*x[i] for i in range(m) if i!=k)%P
            x[k]=(-s)*pow(w[k],P-2,P)%P; pts.append(x)
        return pts
    def mval(e,x):
        r=1
        for j,k in enumerate(e):
            if k: r=r*pow(lin(L[j],x),k,P)%P
        return r
    E=[(I,J,hyperpts(w)) for (I,J,w) in edges]
    nbr={i:[] for i in range(nI)}
    for ei,(I,J,_) in enumerate(E): nbr[I].append((J,ei)); nbr[J].append((I,ei))
    cache={}
    def rv(mi,ei):
        k=(mi,ei)
        if k not in cache: cache[k]=[mval(mons[mi],x) for x in E[ei][2]]
        return cache[k]
    def ratio(mi,mj,ei):
        A=rv(mi,ei); B=rv(mj,ei)
        za=all(v==0 for v in A); zb=all(v==0 for v in B)
        if za and zb: return 'free'
        if za or zb or 0 in A or 0 in B: return None
        r=[A[i]*pow(B[i],P-2,P)%P for i in range(3)]
        return r[0] if r[0]==r[1]==r[2] else None
    tp=[[random.randrange(P) for _ in range(m)] for _ in range(3)]
    def eI(i,x):
        r=1
        for w in fixed[i]: r=r*lin(w,x)%P
        return r
    res={}; cnt=[0]
    ch=[None]*nI
    def finish():
        c=[None]*nI; c[0]=1; st=[0]
        while st:
            i=st.pop()
            for (j,ei) in nbr[i]:
                I,J,_=E[ei]
                r=ratio(ch[i],ch[j],ei) if I==i else ratio(ch[i],ch[j],ei)
                if r=='free': continue
                cj=c[i]*r%P
                if c[j] is None: c[j]=cj; st.append(j)
                elif c[j]!=cj: return
        if None in c: return
        ints=[]
        for x in tp: ints.append(sum(c[i]*mval(mons[ch[i]],x)%P*pow(eI(i,x),P-2,P) for i in range(nI))%P)
        if len(set(ints))!=1 or ints[0]==0: return
        S=ints[0]; x=tp[0]; cv=1
        for i in range(nI): cv=cv*c[i]%P*mval(mons[ch[i]],x)%P*pow(eI(i,x)*S%P,P-2,P)%P
        cnt[0]+=1
        res.setdefault((ratrec(cv),ratrec(S)),[]).append(tuple(ch))
    def rec(k,cs):
        if k==nI:
            if cs==tgt: finish()
            return
        for mi,e in enumerate(mons):
            c2=[a+b for a,b in zip(cs,e)]
            if any(a>b for a,b in zip(c2,tgt)): continue
            if any(j<k and ratio(mi,ch[j],ei) is None for (j,ei) in nbr[k]): continue
            ch[k]=mi; rec(k+1,c2); ch[k]=None
    rec(0,[0]*nL)
    print('==',name,'forms',nL,'monomials',len(mons),'classes',cnt[0],flush=True)
    for (cv,S),Lst in sorted(res.items(),key=lambda t:str(t[0])):
        print('   c =',cv,' w=6^6c =',(cv*46656 if cv is not None else None),' int =',S,' #',len(Lst),flush=True)
    return res
def gr24(extra=()):
    # params x0..x3 (m=4)
    def d(a,b): v=[0]*4; v[a]+=1; v[b]-=1; return v
    FP=[frozenset(p) for p in itertools.combinations(range(4),2)]
    fixed=[[d(j,i) for i in I for j in range(4) if j not in I] for I in FP]
    edges=[]
    for ii,I in enumerate(FP):
        for a in I:
            for b in range(4):
                if b in I: continue
                J=frozenset(set(I)-{a}|{b}); jj=FP.index(J)
                if ii<jj: edges.append((ii,jj,d(a,b)))
    return 4,fixed,edges
def p1p2():
    # params x0,x1,y0,y1,y2 (m=5)
    def v(**k):
        r=[0]*5
        for key,val in k.items(): r[int(key[1:])]+=val
        return r
    FPs=[(i,j) for i in range(2) for j in range(3)]
    def dx(i): r=[0]*5; r[1-i]+=1; r[i]-=1; return r
    def dy(j,k): r=[0]*5; r[2+k]+=1; r[2+j]-=1; return r
    fixed=[[dx(i)]+[dy(j,k) for k in range(3) if k!=j] for (i,j) in FPs]
    edges=[]
    for a,(i,j) in enumerate(FPs):
        for b,(i2,j2) in enumerate(FPs):
            if a<b and ((i!=i2 and j==j2) or (i==i2 and j!=j2)):
                edges.append((a,b, dx(i) if i!=i2 else dy(j,j2)))
    return 5,fixed,edges
if __name__=='__main__':
    which=sys.argv[1]
    if which=='gr24':
        m,f,e=gr24(); run('Gr(2,4)',m,f,e)
    if which=='gr24x':   # extra forms x_a+x_b-x_c-x_d
        m,f,e=gr24()
        ex=[[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1]]
        run('Gr(2,4)+partition forms',m,f,e,extra=ex)
    if which=='p1p2':
        m,f,e=p1p2(); run('P1xP2',m,f,e)
def p5(V):
    """P^5 with weights x_i = <v_i, params>; V = list of 6 vectors (length m)."""
    m=len(V[0])
    def d(i,j): return [V[j][k]-V[i][k] for k in range(m)]
    fixed=[[d(i,j) for j in range(6) if j!=i] for i in range(6)]
    edges=[(i,j,d(i,j)) for i in range(6) for j in range(i+1,6)]
    return m,fixed,edges
if __name__=='__main__' and sys.argv[1]=='p5':
    import ast
    confs={
     'full':[[1 if k==i else 0 for k in range(6)] for i in range(6)],
     'octahedron':[[1,0,0],[0,1,0],[0,0,1],[-1,0,0],[0,-1,0],[0,0,-1]],
     'prism':[[1,0,0],[0,1,0],[-1,-1,0],[1,0,1],[0,1,1],[-1,-1,1]],
     'hexagon+':[[1,0,1],[0,1,1],[-1,1,1],[-1,0,1],[0,-1,1],[1,-1,1]],
     'A3pts':[[0,0,1],[1,0,1],[0,1,1],[1,1,1],[2,0,1],[0,2,1]],
    }
    for nm in sys.argv[2].split(','):
        m,f,e=p5(confs[nm]); run('P5 '+nm,m,f,e)
