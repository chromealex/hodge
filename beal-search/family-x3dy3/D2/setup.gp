\\ place setup: D, kappa=[k0,k1,k2], quad (1) or linear (0)
teichK(beta,f)={my(q=11^f, u=padK(beta)); for(i=1,NP+2, u=u^q); u};
resH(h)={my(p=lift(h)); Mod(Mod(subst(lift(p),y,1),Kpol)*Mod(1,11),Kpol)}; \\ residue mod lambda (needs integral input)
resK(c)=my(p=lift(c)); [truncate(polcoef(p,0,w))%11*1, truncate(polcoef(p,1,w))%11];
\\ residue of an H element as pair in F11^2 (basis 1,w)
resHv(h)={my(p=lift(h),s=lift(polcoef(p,0,y))); [round(truncate(polcoef(s,0,w)))%11, round(truncate(polcoef(s,1,w)))%11]};
sqrtH(u,s0)={my(s=s0); for(i=1,12, s=(s+u/s)/2); s};
place(D,kap,quad)={
  my(R=polrootspadic(x^3-D,11,NP)[1], X=Mod(if(quad,R*w,R),Kpol), kp=kap[1]+kap[2]*X+kap[3]*X^2, b=kp/4, f=if(quad,2,1));
  my(bres=Mod(Mod(lift(b),Kpol),11)); \\ not used
  [X,b,f]
};
