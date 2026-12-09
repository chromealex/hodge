\\ Скан рациональных w = a/b (0<w, w≠1, a,b ≤ NB): доля p (5..P) с ≥3 корнями ±p^2 в множителе V.
\\ У ψ=5/3 (w=(3/5)^6) доля ≈ 1/2 (все инертные в Q(√19)), у общих w ≈ 0.05-0.1.
default(parisize, 4*10^8);
H = hgminit([2,3,6],[1,1,1,1,1]);
nroots(C,p) = {my(m=0,P=C); while(subst(P,'x,p^2)==0, P=P/('x-p^2); m++); while(subst(P,'x,-p^2)==0, P=P/('x+p^2); m++); m};
tfrac(z, PM) = {my(g=0,t=0); forprime(p=5, PM, if(valuation(numerator(z),p)||valuation(denominator(z),p)||valuation(numerator(z-1),p), next);
   t++; if(nroots(Pol(Vecrev(hgmeulerfactor(H,z,p)),'x),p)>=3, g++)); [g,t]};
NB = 80;
{for(b=1, NB, for(a=1, NB, if(gcd(a,b)!=1 || a==b, next); my(w=a/b, r=tfrac(1/w, 60));
   if(r[1] >= 4, my(r2=tfrac(1/w, 200)); if(r2[1] >= r2[2]/4, print("w=", w, "  ", r2, "  1-w=", factor(1-w))))));}
\\ и точки w = ψ^{-6}, ψ = r/s малой высоты
{for(s=1, 30, for(r=1, 30, if(gcd(r,s)!=1 || r==s, next); my(w=(s/r)^6, r1=tfrac(1/w, 60));
   if(r1[1] >= 4, my(r2=tfrac(1/w,200)); if(r2[1] >= r2[2]/4, print("psi=", r/s, " w=", w, "  ", r2, "  1-w=", factor(1-w))))));}
quit
