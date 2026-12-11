a=(1-r^2)/24; c6p=-(216*a^2-36*a+1); kap=(r^3+c6p)/(864*r^3);
f=kap*a; print("f=kappa*alpha = ",factor(f));
F=r*(f-4*c)*f; N=numerator(F); D=denominator(F); print(factor(D)); 
P=N*D; \\ squareness of N/D same as N*D
print(factor(subst(P,c,0)));
print("f-4c numerator:", factor(numerator(f-4*c)));
\\ discriminant in r of numerator(f-4c) as poly in c
g=numerator(f-4*c); dsc=poldisc(g,r); print("disc factor: ",factor(dsc));
quit
