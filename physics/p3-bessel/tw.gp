\p 50
default(seriesprecision,1200);
IKM(a,b,n)=intnum(t=0,[oo,b-a],besseli(0,t)^a*besselk(0,t)^b*t^n);
M=1200; e(n)=eta(x^n+O(x^M)); v(f)=vector(M-5,n,polcoeff(f,n));
f8=x*e(2)^4*e(4)^4; L8=lfuncreate([v(f8),0,[0,1],4,8,1]);
mf=mfinit([24,6],0); B=mfeigenbasis(mf); print(#B);
for(i=1,#B, F=B[i]; L=lfuncreate(lfunmf(mf,F)); print(i," ",mfcoefs(F,8)," r6=",IKM(0,6,0)/(108*Pi^2*lfun(L,4))," r65=",IKM(1,5,0)/(144*lfun(L,5))));
print("I0K0^3 / 8L(f8,3) = ", IKM(1,3,0)/(8*lfun(L8,3)));
print("K0^4/ 4pi^2 L(f8,2) = ", IKM(0,4,0)/(4*Pi^2*lfun(L8,2)));
quit
