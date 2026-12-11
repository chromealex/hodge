read("quat.gp"); read("weight.gp");
a = [1,2,0,1,0,1,0,0]~; b = [0,1,1,0,2,0,0,1]~;
print(norml2(phiq(mul(a,b),2) - phiq(a,2)*phiq(b,2)));
print(norml2(rho(mul(a,b),1,2) - rho(a,1,2)*rho(b,1,2)));
print(matdet(phiq(a,2)), "  ", emb(nrd(a)));
print(norml2(rho(sc(lift(eps)),1,2) - matid(3)));
