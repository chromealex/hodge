default(realprecision,40);
F3(x)= my(g=t->besselk(0,t)^3*exp(I*x*t)); real(intnum(t=[0,-1/2],1,g(t))+intnum(t=1,[oo,3],g(t)));
N=400;
u=vector(N); u[1]=1+O(e^2); u[2]=(3+O(e^2))/(1+e)^2;  \\ u_n(eps) index shift
{ for(n=1,N-2, m=n+e; u[n+2]=((10*m^2+10*m+3)*u[n+1]-9*m^2*u[n])/(m+1)^2); }
\\ careful: recurrence for n>=1 uses u_{n-1}; u[1]=u_0
a=vector(N,n,polcoef(truncate(u[n]),0,e)); b=vector(N,n,polcoef(truncate(u[n]),1,e));
print(a[1..6]);
y0(t)=sum(n=1,N,a[n]*t^(n-1));
y1(t)=y0(t)*log(abs(t))+sum(n=1,N,b[n]*t^(n-1));
xs=[5,6,7,8,9,10,12,14];
{
foreach([0,1],p,
  rows=vector(#xs,k, my(x=xs[k],t=-1/x^2,Y0=y0(t),Y1=y1(t)); [Y0^2,Y0*Y1,Y1^2, F3(x)*x^p]);
  M=matrix(3,3,i,j,rows[i][j]); c=matsolve(M,vector(3,i,rows[i][4])~);
  print("p=",p," c=",c);
  for(k=4,#xs, print("  resid x=",xs[k]," ",rows[k][1]*c[1]+rows[k][2]*c[2]+rows[k][3]*c[3]-rows[k][4])));
}
quit
