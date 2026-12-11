NT=300; NP=20;
read("inflog.gp");
\\ D=5 quadratic place: X=R*w
R=polrootspadic(x^3-5,11,NP)[1];
Xq=Mod(R*w,Kpol); kap=1-4*Xq+2*Xq^2; b=kap/4;
tP=-2; YP=(tP-Xq)/(tP+Xq);
UQ=Mod(1+O(11^NP),Phi)*Mod(1,Kpol); YQ=Mod(1,Phi)*YP;
L=inflog(UQ,YQ,b);
\\ check membership in H and print residues
for(j=1,5, my(v=lift(L[j])); print(j-1," x-degree ",poldegree(v,x)," const ", lift(polcoef(v,0,x))));
