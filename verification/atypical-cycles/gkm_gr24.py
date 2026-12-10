# Localization surfaces on Gr(2,4): S1 = { u_I = f_I / (e_I * int f) } with f = (a-b)^4, int = 10.
# Search all equivariant degree-4 classes f whose restrictions f_I = c_I * (monomial in d_ab = x_a - x_b) and with
# prod_I f_I / prod_I e_I constant (each pair exponent sums to 4 over I). Then u_I = f_I/(e_I int f) is a surface
# (if image 2-dim) in Z_c with c = prod u_I.
import itertools, random, sys
from fractions import Fraction
P=2**61-1; random.seed(11)
pairs=[(a,b) for a in range(4) for b in range(a+1,4)]
FP=[frozenset(p) for p in pairs]          # fixed points I
mons=[e for e in itertools.product(range(5),repeat=6) if sum(e)==4]
def dval(x,a,b): return (x[a]-x[b])%P
def mval(e,x):
    r=1
    for (a,b),k in zip(pairs,e):
        if k: r=r*pow(dval(x,a,b),k,P)%P
    return r
def eI(I,x):
    r=1
    for i in I:
        for j in range(4):
            if j not in I: r=r*((x[j]-x[i])%P)%P
    return r
# edges: I -- J = I - a + b, weight x_a - x_b
edges=[]
for I in FP:
    for a in I:
        for b in range(4):
            if b in I: continue
            J=frozenset(set(I)-{a}|{b})
            if FP.index(I)<FP.index(J): edges.append((FP.index(I),FP.index(J),a,b))
# substitution points for each (a,b): x_b = x_a
subs={}
for a in range(4):
    for b in range(4):
        if a==b: continue
        pts=[]
        for _ in range(3):
            x=[random.randrange(P) for _ in range(4)]; x[b]=x[a]; pts.append(x)
        subs[(a,b)]=pts
rv={}
for mi,e in enumerate(mons):
    for k,pts in subs.items(): rv[(mi,k)]=[mval(e,x) for x in pts]
def ratio(mi,mj,a,b):
    A=rv[(mi,(a,b))]; B=rv[(mj,(a,b))]
    za=all(v==0 for v in A); zb=all(v==0 for v in B)
    if za and zb: return 'free'
    if za or zb or any(v==0 for v in A+B): return None
    r=[A[i]*pow(B[i],P-2,P)%P for i in range(3)]
    return r[0] if r[0]==r[1]==r[2] else None
nbr={i:[] for i in range(6)}
for (i,j,a,b) in edges: nbr[i].append((j,a,b)); nbr[j].append((i,a,b))
results={}; count=0
choice=[None]*6
def rec(k,colsum):
    global count
    if k==6:
        if any(c!=4 for c in colsum): return
        count+=1; finish(); return
    for mi,e in enumerate(mons):
        cs=[c+v for c,v in zip(colsum,e)]
        if any(c>4 for c in cs): continue
        ok=True
        for (j,a,b) in nbr[k]:
            if j<k and ratio(mi,choice[j],a,b) is None: ok=False; break
        if not ok: continue
        choice[k]=mi; rec(k+1,cs); choice[k]=None
def ratrec(a):
    r0,r1=P,a%P; s0,s1=0,1
    while r1*r1*2>P: q=r0//r1; r0,r1=r1,r0-q*r1; s0,s1=s1,s0-q*s1
    if s1==0: return None
    f=Fraction(r1,s1); return f if (f.numerator*pow(f.denominator,-1,P)-a)%P==0 else None
tpts=[[random.randrange(P) for _ in range(4)] for _ in range(3)]
def finish():
    # constants: c_i/c_j = ratio (f_I = c_I m_I, need c_I m_I = c_J m_J on x_a=x_b)  => c_I/c_J = m_J/m_I = 1/ratio
    c=[None]*6; c[0]=1; stack=[0]
    while stack:
        i=stack.pop()
        for (j,a,b) in nbr[i]:
            r=ratio(choice[i],choice[j],a,b)
            if r=='free': continue
            cj=c[i]*r%P   # c_i m_i = c_j m_j -> c_j = c_i * m_i/m_j
            if c[j] is None: c[j]=cj; stack.append(j)
            elif c[j]!=cj: return
    if any(v is None for v in c): return   # disconnected constraints -> family (skip)
    ints=[]
    for x in tpts:
        s=0
        for i,I in enumerate(FP): s=(s+c[i]*mval(mons[choice[i]],x)%P*pow(eI(I,x),P-2,P))%P
        ints.append(s)
    if not (ints[0]==ints[1]==ints[2]) or ints[0]==0: return
    S=ints[0]
    cv=1
    for i in range(6): cv=cv*c[i]%P
    # prod u = prod c_i * prod m_i/prod e_I / S^6 ; evaluate sign factor numerically
    x=tpts[0]; pm=1; pe=1
    for i,I in enumerate(FP): pm=pm*mval(mons[choice[i]],x)%P; pe=pe*eI(I,x)%P
    cval=cv*pm%P*pow(pe,P-2,P)%P*pow(pow(S,6,P),P-2,P)%P
    key=(ratrec(cval),ratrec(S))
    results.setdefault(key,[]).append(tuple(choice))
rec(0,[0]*6)
print('GKM-consistent tuples:',count)
for (cv,S),L in sorted(results.items(),key=lambda t:str(t[0])):
    print('c =',cv,' w = 6^6 c =',cv*46656 if cv is not None else None,' int =',S,' #',len(L))
