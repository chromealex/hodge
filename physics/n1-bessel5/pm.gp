default(realprecision,80);
mf=mfinit([60,3,-15],0); f=mfeigenbasis(mf)[1]; Ls=lfunmf(mf,f);
\\ pick embedding with a3 = sqrt5 - 2i
c=mfcoefs(f,3); emb=mfembed(f,c);
k=0; for(j=1,#emb, if(abs(emb[j][4]-(sqrt(5)-2*I))<1e-20, k=j)); print("emb ",k);
L=lfun(Ls[k],2); r=sqrt(5);
mom(a,b,n)=intnum(t=0,[oo,b-a],besseli(0,t)^a*besselk(0,t)^b*t^n);
A=vector(3,j,mom(0,5,2*(j-1))); B=vector(3,j,mom(1,4,2*(j-1))); C=vector(3,j,mom(2,3,2*(j-1)));
print("A0 check ", A[1]/(Pi/4*((125-13*r)*real(L^2)+(41*r-125)*imag(L^2)))-1);
X=[real(L^2),imag(L^2),abs(L)^2];
{
for(kk=-3,3,
 foreach([["A",A],["B",B],["C",C]],P,
  for(j=1,3, v=P[2][j];
   basis=concat([v], concat(vector(3,i,X[i]*Pi^kk), vector(3,i,r*X[i]*Pi^kk)));
   d=lindep(basis,60);
   if(d[1]!=0 && vecmax(abs(d))<10^8, print(P[1],j-1," pi^",kk," : ",d)))));
}
quit
