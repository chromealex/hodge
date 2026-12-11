E=ellinit([0,0,0,-1156,0]); P=[[-16,120],[-2,48]];
c2tab=Map(); {f=readvec("c2.txt"); for(i=1,#f, mapput(c2tab,f[i][1],f[i][2]));}
smallrat(r,p)={for(b=1,200, my(a=lift(r*b)); if(a>p/2,a-=p); if(abs(a)<=200, return(Str(a,"/",b)))); "-"};
{
forprime(p=29,400, if(p%4!=1 || p==61 || !mapisdefined(c2tab,p), next);
  my(ap=ellap(E,p), rts=polrootspadic(x^2-ap*x+p,p,8), al=if(valuation(rts[1],p)==0,rts[1],rts[2]));
  my(R=ellpadicregulator(E,p,8,P), v=valuation(R,p));
  my(rr=Mod(truncate(R/p^2),p), e=Mod(truncate((1-1/al)^2),p), c=Mod(mapget(c2tab,p),p));
  my(ratio=c/(e*rr));
  print(p," vReg=",v," ratio=",lift(ratio)," small=",smallrat(ratio,p)," ratio*al=",smallrat(ratio*Mod(truncate(al),p),p)," ratio/al=",smallrat(ratio/Mod(truncate(al),p),p)));
}
