"""Rigorous Frobenius traces over F_q (q=p^f) on the descended motive V_{z*} of L*X, z*=1/(16c_X):
V = H^1(P^1_r, j_*(F_L(lambda=16 z/r^2) (x) F_X(r))),  tr Frob_q = -sum_r tr(Frob_q | stalk).
Models (semistable, Hasse-matched to the blocks, see models.py):
  L: y^2=x(x-1)(x-lambda)
  A: Gamma1(6) Tate form, c=-r/(r+1);  C: c=-r;  F: c=8r-1;  [a1..a6]=[1-c,-(c+c^2),-(c+c^2),0,0]
  D: Gamma1(5) Tate form [1-c,-c,-c,0,0], c=-r
Stalks: generic r: a_L a_X with a=q+1-#E(F_q) (also correct at a nodal fibre: +-1 on invariants);
r=0,inf (both multiplicative): (1+q) eps_L eps_X; for f even this is (1+q)."""
import sys, cypari2
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
pari('npts(ai,F)= my(c=1); for(i=1,#F, my(x0=F[i], A=ai[1]*x0+ai[3], B=x0^3+ai[2]*x0^2+ai[4]*x0+ai[5], d=A^2+4*B); c+= if(d==0,1, if(issquare(d),2,0))); c')
pari('aE(ai,F,q)= my(E=ellinit(ai)); if(E==[], q+1-npts(ai,F), ellap(E))')
pari('aiL(l)=[0,-(1+l),0,l,0]')
pari('ai6(c)=[1-c,-(c+c^2),-(c+c^2),0,0]')
pari('ai5(c)=[1-c,-c,-c,0,0]')
pari('aiX(X,r)= if(X=="A", if(r==-1, ai6(1/(8*r-1)), ai6(-r/(r+1))), X=="C", ai6(-r), X=="F", ai6(8*r-1), X=="D", ai5(-r))')
CX={'A':-8,'C':9,'F':72,'D':-1}
pari('''trX(X,cX,p,f)= my(g=ffgen(p^f,'w), o=g^0, q=p^f, z=1/(16*cX)*o, gen=ffprimroot(g), F=vector(q), w=o, tot=0, bad=0);
  F[1]=0*o; F[2]=o; for(i=3,q, w*=gen; F[i]=w);
  for(i=2,q, my(r=F[i], ai=aiX(X,r)); if(ai==0, bad=1; next); tot += aE(aiL(16*z/r^2),F,q)*aE(ai,F,q));
  [-tot, bad]''')
if __name__=='__main__':
    X=sys.argv[1]; p=int(sys.argv[2]); f=int(sys.argv[3])
    print(X,p,f,pari(f'trX("{X}",{CX[X]},{p},{f})'))
