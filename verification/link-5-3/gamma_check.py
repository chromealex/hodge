"""Lemma D witness: Tr(U_x0|Frob_P') = (3/p) Tr(U_x0|Frob_P) at split p, and witnesses excluding
the other 7 quadratic characters of G_Q unramified outside {2,3}. Uses fast_u.gp formulas (both primes over p)."""
import cypari2
P=cypari2.Pari(); P.allocatemem(400*10**6)
P('read("../common-conjectures/fast_u.gp")')
P('trU(p,s)={my(x=Mod(28*s-125,p)/Mod(28*s+125,p), A=vector(p-1), B=vector(p-1), S=0, y1, w, y2);'
  'for(v=2,p-1, A[v]=T6(v,p); B[v]=T3(v,p));'
  'for(t=2,p-1, y1=Mod(t,p)/(t-1); w=x/t; if(w==0||w==1,next); y2=w/(w-1);'
  'if(y1==0||y1==1||y2==0||y2==1,next); S+=A[lift(y1)]*B[lift(y2)]);'
  '-S-(kronecker(-1,p)+kronecker(-3,p))*(p+1)}')
others=[1,-1,2,-2,-3,6,-6]
need=set(others); rows=[]
p=7
while True:
    p=int(P(f'nextprime({p}+1)'))
    if p>400: break
    if int(P(f'kronecker(76,{p})'))!=1: continue
    s=int(P(f'lift(sqrt(Mod(19,{p})))'))
    a=int(P(f'trU({p},{s})')); b=int(P(f'trU({p},{p-s})'))
    k3=int(P(f'kronecker(3,{p})'))
    ok=(b==k3*a)
    rows.append((p,a,b,k3,ok))
    c=(int(P(f'kronecker(-1,{p})'))+int(P(f'kronecker(-3,{p})')))*(p+1)
    if a!=0 and a+2*c!=0 and b!=0 and b+2*c!=0:   # robust to the sign of input E
        for d in list(need):
            if int(P(f'kronecker({3*d},{p})'))==-1: need.discard(d)
for r in rows: print(r)
print('all consistent with gamma=chi_3:', all(r[4] for r in rows), ' characters not yet excluded:', need)
