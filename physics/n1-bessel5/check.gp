default(realprecision,50);
A0=intnum(t=0,[oo,5],besselk(0,t)^5);
chk(L2,r)=Pi/4*((125-13*r)*real(L2^2)+(41*r-125)*imag(L2^2));
{
foreach([-15,-20,-4],D,
 mf=mfinit([60,3,D],0); B=mfeigenbasis(mf);
 for(i=1,#B, Ls=lfunmf(mf,B[i]);
  for(j=1,#Ls, L2=lfun(Ls[j],2);
   foreach([sqrt(5),-sqrt(5)],r, R=chk(L2,r);
     e=abs(R/A0-1);
     if(e<1e-6, print("MATCH D=",D," form ",i," emb ",j," r=",r," relerr ",e))))));
}
print("done");
quit
