\p 40
default(seriesprecision,800);
M=800;
e(n)=eta(x^n+O(x^M));
th(n)=1+2*sum(k=1,sqrtint(M\n)+1,x^(n*k^2))+O(x^M);
\\ tau=4z: eta(tau)^6 -> x*e(4)^6 ; theta3 nome e^{i pi tau}=q^2 -> th(2)
h=x*e(4)^6*th(2)^2;
print(Vec(h)[1..20]);
mf=mfinit([16,4],1); \\ full space? use cusp space
mfc=mfinit([16,4],1);
B=mfbasis(mfc); print(#B);
V=concat(0,Vec(h)[1..200]); co=mftobasis(mfc, V, 1); print(co); E=mfeigenbasis(mfc); for(i=1,#E,print(mfcoefs(E[i],10))); print(mfcoefs(mfc,10)); print(V[1..11]);
quit
