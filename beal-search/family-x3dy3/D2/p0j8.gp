read("setup.gp");
pl=place(2,[1,-2,1],1); X=pl[1]; b=pl[2];
\\ beta = residue of b^(1/11) = (b mod 11)^11 for f=2
bl=lift(b); bmod=Mod(Mod(truncate(polcoef(bl,0,w))+truncate(polcoef(bl,1,w))*w,11),w^2+w+1);
beta=bmod^11; U0=teichK(lift(lift(beta)),2);
print("U0^11/b-1 val: ", valuation(lift(lift(U0^11/b-1)),11));
Y02=(U0^11/b-1)/3;
H1=Mod(1,Phi);
u=H1*Y02/lam^10;   \\ unit in H
ur=resHv(u); print("D residue (u mod lambda) = ",ur);
\\ find sqrt of residue in F121
s0=0; for(a=0,10,for(c=0,10, my(z=Mod(Mod(a+c*w,11),Kpol)); if(z^2==Mod(Mod(ur[1]+ur[2]*w,11),Kpol), s0=[a,c]; break(2))));
print("sqrt residue ",s0);
sq=sqrtH(u,H1*Mod(s0[1]+s0[2]*w+O(11^NP),Kpol)); Y0=lam^5*sq;
print("check Y0^2-Y02 val: ", valuation(lift(lift(polcoef(lift(Y0^2-H1*Y02),0,y))),11));
UQ=H1*U0; L=inflog(UQ,Y0,b);
minv(h)=my(p=lift(h),m=oo); for(k=0,poldegree(p,y), my(c=lift(polcoef(p,k,y))); for(e=0,1, my(q=polcoef(c,e,w)); if(q!=0 && valuation(q,11)<oo, m=min(m,10*valuation(q,11)+k)))); m;
for(j=1,5, my(v=L[j]*lam^5, xs=lift(v)); print("j=",j-1," minval x-coeffs(lam-units) ",vector(10,i,minv(Mod(polcoef(xs,i,x),Phi)))," val const ",minv(Mod(polcoef(xs,0,x),Phi))," res lam^5*Lambda = ",resHv(Mod(polcoef(xs,0,x),Phi))));
print("precision const j=0: ", polcoef(lift(polcoef(lift(polcoef(lift(L[1]*lam^5),0,x)),0,y)),0,w));
print("precision x^1 j=0: ", lift(polcoef(lift(L[1]*lam^5),1,x)));
