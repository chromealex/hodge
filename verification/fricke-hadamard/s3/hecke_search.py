"""Search for Hecke-type correspondences on the Schoen fibre X_{t*}=E_L(s) x_s E_B(t*/s), t*=1/(12 sqrt3):
curves {(s,s')} along which E_L(s)~E_L(s') (isogeny of degree n) and E_B(t/s)~E_B(t/s') (degree m).
Mod p (sqrt3 in F_p): for random s0, gcd over F_p in s' of
  A(s') = num Q_n(jL(s0); jL(s')),  B(s') = num Q_m(jB(t/s0); jB(t/s')),
Q_n(j;Y) = product over all degree-n isogenies (composed from polmodular of primes).
Trivial factors s'=s0 (diagonal) and s'=1/(16 s0) (known correspondence T) are removed.
A positive residual degree for every s0 indicates a new shared component."""
import sys, random, cypari2
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
pari('jL(s)= my(l=16*s^2); 256*(l^2-l+1)^3/(l^2*(l-1)^2)')
pari('WB=ellfromeqn(x^2*y+x*y^2+1+kk*x*y); jBk=ellinit(WB).j')
pari('jB(r)= subst(jBk,kk,(1-3*r)/r)')
pari('PM=vector(13,l,if(isprime(l),polmodular(l),0))')
# Qn(j0) as polynomial in Y over F_p
pari('''Qn(n,j0)= my(f=factor(n),P='Y-j0);
  for(i=1,#f~, for(e=1,f[i,2], my(l=f[i,1], M=substvec(PM[l],[x,y],['U,'Y])); P=polresultant(subst(P,'Y,'U), M, 'U)));
  P''')
pari('''resid(n,m,p,t,s0)= my(o=Mod(1,p), s=s0*o, A,B,g, S=variable());
  A=numerator(subst(Qn(n,jL(s)), 'Y, jL('z))); B=numerator(subst(Qn(m,jB(t/s)), 'Y, jB(t/'z)));
  g=gcd(A,B); if(g==0,return(-1));
  foreach([s, 1/(16*s)], w, while(subst(g,'z,w)==0, g=g/('z-w)));
  poldegree(g)''')
if __name__=='__main__':
    N=int(sys.argv[1]) if len(sys.argv)>1 else 6
    ps=[p for p in range(1000,1400) if pari.isprime(p) and p%12 in (1,11)][:1]
    N0=int(sys.argv[2]) if len(sys.argv)>2 else 1
    for n in range(N0,N+1):
      for m in range(1,N+1):
        if n==1 and m==1: continue
        out=[]
        for p in ps:
            t=pari(f'1/(12*sqrt(Mod(3,{p})))')
            for s0 in random.sample(range(2,p-1),4):
                try: out.append(int(pari(f'resid({n},{m},{p},Mod({t.lift()},{p}),{s0})')))
                except cypari2.PariError: out.append('x')
        print(n,m,out,flush=True)
