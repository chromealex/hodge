read("hecke.gp");
default(realprecision,90);
thetavals(p,q)={
  my(b=0); for(x=1,q-1, if((x^2+1)%q==0, b=x; break));
  my(g=Mod(lift(znprimroot(q)),q));
  my(N=4*68^2*q^2, M=95000*q/41);
  my(an=vector(p,k,vector(M)), R=sqrtint(M), zs=vector(p,j,exp(2*Pi*I*(j-1)/p)));
  for(x=-R,R, for(y=-R,R, my(n=x^2+y^2); if(n>0 && n<=M && gcd(n,2*17*q)==1,
     my(a=x+y*I, pv=psival(a)); if(pv, my(l=znlog(Mod(x-y*b,q)/Mod(x+y*b,q), g)%p);
       for(k=0,p-1, an[k+1][n]+=pv*zs[(k*l)%p+1]/4)))));
  vector(p,k, my(L=lfuncreate([an[k],1,[0,1],2,N,1])); my(r=lfunrootres(L)[3]); L=lfuncreate([an[k],1,[0,1],2,N,r]); [r,lfun(L,1),lfuncheckfeq(L)])};
