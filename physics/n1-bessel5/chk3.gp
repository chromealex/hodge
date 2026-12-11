default(realprecision,40);
D(j,x)= my(g=t->besselk(0,t)^3*(I*t)^j*exp(I*x*t)); real(intnum(t=[0,-1/2],1,g(t))+intnum(t=1,[oo,3],g(t)));
P=[x, 7*x^2+12, 6*x*(x^2+5), (x^2+1)*(x^2+9)];
foreach([1,3,10,25],X, r=sum(j=0,3,subst(P[j+1],x,X)*D(j,X)); print(X," resid ",r," F=",D(0,X)));
quit
