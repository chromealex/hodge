default(realprecision,50);
D(j,x)= my(g=t->besselk(0,t)^3*(I*t)^j*exp(I*x*t)); real(intnum(t=[0,-1/2],1,g(t))+intnum(t=1,[oo,3],g(t)));
xs=vector(36,k,0.1*k);
Fv=vector(#xs,k,vector(5,j,D(j-1,xs[k])));
print("F3(0.1)=",Fv[1][1]);
{
for(deg=1,4, for(ord=1,4,
  S=(deg+1)*(ord+1); if(S>=#xs, next);
  M=matrix(#xs,S,k,c, my(i=(c-1)%(deg+1), j=(c-1)\(deg+1)); xs[k]^i*Fv[k][j+1]);
  for(c=1,S, nrm=sqrt(sum(k=1,#xs,M[k,c]^2)); for(k=1,#xs,M[k,c]/=nrm));
  e=qfjacobi(M~*M)[1];
  print("deg ",deg," ord ",ord," min eig ",vecmin(abs(e)))));
}
quit
