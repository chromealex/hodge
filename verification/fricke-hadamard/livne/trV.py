"""Rigorous Frobenius trace on V_{t*} = H^1(P^1, j_*(F_L (x) phi_{t*}^* F_B)) over F_q, q=p^f, t*=1/(12 sqrt 3),
via Grothendieck-Lefschetz: tr = - sum_{s in P^1(F_q)} tr(Frob | (j_*W)_s).
  E_L(s): y^2 = x(x-1)(x-16 s^2)                (period sum C(2n,n)^2 s^{2n})
  E_B(r): x^2 y + x y^2 + z^3 + k x y z = 0, k=(1-3r)/r   (period CT((3-x-y-1/(xy))^n), Zagier B)
Stalks: s generic: a_L(s) a_B(t/s) (a = q+1-#E(F_q); for nodal fibres this is the trace +-1 on invariants);
s=0,inf: (1+q) eps_L eps_B (J2 (x) J2 invariants), eps_L=eta(-1) at s=0,inf; eps_B(r=inf)=a of nodal k=-3 cubic,
eps_B(r=0)=+1 (triangle xyz=0 with rational components: split)."""
import sys, cypari2
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
pari('WB = ellfromeqn(x^2*y+x*y^2+1+kk*x*y)')
pari('cub(k,F)= my(c=3); for(i=1,#F, my(x0=F[i]); if(x0!=0, my(d=(x0^2+k*x0)^2-4*x0); c+= if(d==0,1, if(issquare(d),2,0)))); c')
pari('ptsL(l,F)= my(c=1); for(i=1,#F, my(v=F[i]*(F[i]-1)*(F[i]-l)); c+= if(v==0,1, if(issquare(v),2,0))); c')
pari('aL(s,F,q)= my(l=16*s^2); if(l==0||l==1, q+1-ptsL(l,F), ellap(ellinit([0,-(1+l),0,l,0])))')
pari('aB(r,F,q)= my(k=(1-3*r)/r, E=ellinit(substvec(WB,[kk],[k]))); if(E==[], q+1-cub(k,F), ellap(E))')
pari('''trV(p,f,sg)= my(g=ffgen(p^f,'w), o=g^0, q=p^f, s3=sqrt(3*o), t=1/(sg*12*s3), gen=ffprimroot(g), F=vector(q), z=o, tot=0, eta);
  F[1]=0*o; F[2]=o; for(i=3,q, z*=gen; F[i]=z);
  for(i=2,q, my(s=F[i]); tot += aL(s,F,q)*aB(t/s,F,q));
  eta=if(issquare(-o),1,-1);
  tot += (1+q)*eta*(q+1-cub(-3*o,F)) + (1+q)*eta*1;
  -tot''')
if __name__=='__main__':
    p=int(sys.argv[1]); f=int(sys.argv[2]); sg=int(sys.argv[3]) if len(sys.argv)>3 else 1
    print(p,f,sg,pari(f'trV({p},{f},{sg})'))
