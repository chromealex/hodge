default(realprecision,50);
D(j,x)= my(g=t->besselk(0,t)^3*(I*t)^j*exp(I*x*t)); real(intnum(t=[0,-1/2],1,g(t))+intnum(t=1,[oo,3],g(t)));
xs=vector(30,k,0.13*k);
Fv=vector(#xs,k,vector(4,j,D(j-1,xs[k])));
deg=4;ord=3;S=(deg+1)*(ord+1);
M=matrix(#xs,S,k,c, my(i=(c-1)%(deg+1), j=(c-1)\(deg+1)); xs[k]^i*Fv[k][j+1]);
q=qfjacobi(M~*M); e=q[1]; i0=1; for(i=2,#e, if(abs(e[i])<abs(e[i0]),i0=i)); v=q[2][,i0];
\\ normalise by largest
m=1; for(i=2,#v, if(abs(v[i])>abs(v[m]),m=i)); v=v/v[m];
w=bestappr(v,10^6); print(w);
P=vector(ord+1,j, Pol(vector(deg+1,i,w[(j-1)*(deg+1)+deg+2-i]),'x)); for(j=1,#P,print("F^(",j-1,"): ",factor(P[j])));
quit
