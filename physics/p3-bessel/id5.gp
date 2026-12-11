\p 80
default(seriesprecision,3000);
IKM(a,b,n)=intnum(t=0,[oo,b-a],besseli(0,t)^a*besselk(0,t)^b*t^n);
M=3000;
e(n)=eta(x^n+O(x^M));
v(f)=vector(M-5,n,polcoeff(f,n));
f15=x*e(3)^3*e(5)^3+x^2*e(1)^3*e(15)^3;
L=lfuncreate([v(f15),0,[0,1],3,15,1]);
L1=lfun(L,1);L2=lfun(L,2);L3=lfun(L,3);L4=lfun(L,4);
print("L2/(Pi*L1)*sqrt(15)=",L2/(Pi*L1)*sqrt(15));
m=[IKM(0,5,1),IKM(0,5,3),IKM(2,3,1),IKM(2,3,3),IKM(1,4,1),IKM(1,4,3)];
\\ IKM(3,2,1) diverges? I0^3K0^2 grows; skip
for(i=1,6, print(i," ",m[i]," ratio to Pi^2*L2: ",m[i]/(Pi^2*L2)," to Pi*L2:",m[i]/(Pi*L2), " L3:",m[i]/L3, " L4:", m[i]/L4));
for(i=1,6, print(i," lindep[m,Pi^2L2,Pi L3? ,L4*Pi^?]: ", lindep([m[i],Pi^2*L2,Pi^3*L2,Pi*L2,L3,Pi*L3,Pi^2*L3,L4,Pi*L4,Pi^2*L4])));
quit
