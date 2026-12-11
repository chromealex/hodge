\\ Absolute raw logs Lambda_j([Q-infty]), j=0..4, for points Q of C: U^11=b(1+3Y^2) over an unramified
\\ completion K of E at 11 (K=Q11 or Q11(w), w^2+w+1=0), H=K(zeta11), lambda=zeta-1,
\\ valid for Q in the infinity disc of the good model (U/alpha-1 of 11-adic valuation < 1/10).
\\ Formula (good model U=alpha(1+lambda Z), Y=gamma W, t=1/Z):
\\  Lambda_j = -2 lambda^(-j) x^(j+1) g(t)^(1/2)/Y * sum_n c_(j,n) t^n,  x=U-alpha, t=lambda alpha/x,
\\  g(t)=1+sum_(i=1..10) binom(11,i) lambda^(-i) t^i,  g^(-1/2)=sum e_n t^n,
\\  c_(j,n)= sum_i binom(j,i) lambda^(j-i) e_(n-i) * 2/(9-2j+2n) ... (factor 2 absorbed below)
\\ Variables: x (M=H(alpha)), y (zeta11), w (omega).
if(type(NP)=="t_POL",NP=30); if(type(NT)=="t_POL",NT=800);
w; Kpol=w^2+w+1; Phi=subst(polcyclo(11,y),y,y+1);  \\ y = lambda = zeta-1 (Eisenstein basis)
padK(c)=Mod(lift(c)+O(11^NP),Kpol);
\\ universal exact e_n in Q(zeta11)
lamE=Mod(y,Phi);
gE=vector(10,i,binomial(11,i)/lamE^i);
eE=vector(NT+1); eE[1]=Mod(1,Phi);
for(n=1,NT, my(s=Mod(0,Phi)); for(i=1,min(10,n), s+=gE[i]*(n-i/2)*eE[n-i+1]); eE[n+1]=-s/n);
toH(e)=my(p=lift(e)); Mod(sum(k=0,poldegree(p,y),(polcoef(p,k,y)+O(11^NP))*y^k),Phi);
eH=vector(NT+1,n,toH(eE[n]));
lam=Mod(y,Phi)*(1+O(11^NP));
gH=vector(10,i,toH(gE[i]));
\\ c_(j,n) in H
cJ=vector(5,jj,my(j=jj-1); vector(NT+1,nn,my(n=nn-1,s=0); for(i=0,min(j,n), s+=binomial(j,i)*lam^(j-i)*eH[n-i+1]); s/(9-2*j+2*n)));
\\ log of a point Q=(UQ,YQ) (UQ,YQ in H as Mod(.,Phi) with K-coeffs), b in K
inflog(UQ,YQ,b)={
  my(Px=(UQ-x)^11-b, xm=Mod(x,Px), t=lam*(UQ-xm)/xm, tp=Mod(1,Px), S=vector(5,j,0), gt, E=0, out);
  for(n=0,NT, for(j=1,5, S[j]+=cJ[j][n+1]*tp); if(n<=NT, E+=eH[n+1]*tp); tp*=t);
  gt=1+sum(i=1,10,gH[i]*t^i);
  out=vector(5,jj,my(j=jj-1); -2*lam^(-j)*xm^(j+1)*gt*E/YQ*S[jj]);
  out
};
