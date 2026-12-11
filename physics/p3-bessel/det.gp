\p 60
default(seriesprecision,3000);
IKM(a,b,n)=intnum(t=0,[oo,b-a],besseli(0,t)^a*besselk(0,t)^b*t^n);
D5=matdet([IKM(0,5,1),IKM(0,5,3);IKM(2,3,1),IKM(2,3,3)]);
D6=matdet([IKM(0,6,1),IKM(0,6,3);IKM(2,4,1),IKM(2,4,3)]);
D8=matdet([IKM(0,8,1),IKM(0,8,3)-2*IKM(0,8,5);IKM(2,6,1),IKM(2,6,3)-2*IKM(2,6,5)]);
M=2500; e(n)=eta(x^n+O(x^M));
f15=x*e(3)^3*e(5)^3+x^2*e(1)^3*e(15)^3;
f46=x*(e(1)*e(2)*e(3)*e(6))^2;
f66=x*e(2)^9*e(3)^9/(e(1)^3*e(6)^3)+x^2*e(1)^9*e(6)^9/(e(2)^3*e(3)^3);
v(f)=vector(M-5,n,polcoeff(f,n));
L15=lfuncreate([v(f15),0,[0,1],3,15,1]);
L46=lfuncreate([v(f46),0,[0,1],4,6,1]);
L66=lfuncreate([v(f66),0,[0,1],6,6,1]);
print("feq checks: ",lfuncheckfeq(L15)," ",lfuncheckfeq(L46)," ",lfuncheckfeq(L66));
print("first coeffs f15: ",v(f15)[1..12]);
print("D5/(45/(8Pi^2)L(4)) = ",D5/(45/(8*Pi^2)*lfun(L15,4)));
print("D6/(27/(4Pi^2)L(5)) = ",D6/(27/(4*Pi^2)*lfun(L46,5)));
print("D8/(6075/(128Pi^2)L(7)) = ",D8/(6075/(128*Pi^2)*lfun(L66,7)));
quit
