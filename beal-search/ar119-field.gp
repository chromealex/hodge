\\ Independent arithmetic verification, no class group assertion.
P=x^33-420006*x^22+112500900012*x^11-8;
D=2^30*3^33*5^22*11^31;
if(!polisirreducible(P),error("not irreducible"));
N=nfinit(P);
if(N.disc!=D||N.sign!=[1,16],error("field discriminant/signature"));
print("AR119_FIELD_DISCRIMINANT ",N.disc);
for(i=1,4, my(p=[2,3,5,11][i],v=idealprimedec(N,p),ef=vecsort(vector(#v,j,[v[j][3],v[j][4]])),want=[[[11,1],[11,2]],[[3,1],[3,5],[3,5]],[[3,1],[3,5],[3,5]],[[1,1],[10,1],[11,2]]][i]);if(ef!=want,error("decomposition mismatch",p,ef));print("AR119_DECOMPOSITION ",[p,ef]));
print("AR119_FIELD_COMPLETE");
