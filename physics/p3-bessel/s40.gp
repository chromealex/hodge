\p 50
default(seriesprecision,1200);
M=1200;
e(n)=eta(x^n+O(x^M));
v(f)=vector(M-5,n,polcoeff(f,n));
g=x*e(4)^6;
Lg=lfuncreate([v(g),0,[0,1],3,16,1]);
f8=x*e(2)^4*e(4)^4;
L8=lfuncreate([v(f8),0,[0,1],4,8,1]);
s40=intnum(t=0,[oo,2],besseli(0,t)*besselk(0,t)^3);
print(lfuncheckfeq(Lg)); print(s40); print(s40/(2*Pi*lfun(Lg,2))); print(s40/(8*lfun(L8,3)));
quit
