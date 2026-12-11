\\ Own check of GC-3 (N=1): curves E_k: y^2+xy=x^3-k (c4=1, c6=864k-1), E'_a: Y^2+XY+aY=X^3.
E1=ellinit([1,0,0,0,-k]); E2=ellinit([1,0,a,0,0]);
print("c4,c6 E_k: ",[E1.c4,E1.c6]); print("c4,c6 E'_a: ",[E2.c4,E2.c6]);
\\ iso over C(r): c4' = r^2 = u^4 c4 -> u^2 = r ; c6' = u^6 c6 -> k
a0=(1-r^2)/24; kk=solve_k=(r^3+subst(E2.c6,a,a0))/(864*r^3);
print("check c6: ", simplify(subst(E1.c6,k,kk)*r^3 - subst(E2.c6,a,a0)));
f=kk*a0; print("kappa*alpha = ", factor(f));
\\ condition: d*(f-4c)*f square in C(r), d = r (twist by u=sqrt r)
G=r*(f-4*c)*f; P=numerator(G)*denominator(G);
\\ remove square factors over Q(c)(r): squarefree part degree
fa=factor(P); sq=1; for(i=1,#fa~, if(fa[i,2]%2, sq*=fa[i,1])); print("squarefree part (generic c): ", sq); print("degree in r: ", poldegree(sq,r));
\\ special c: check degree parity of squarefree part for c where factors may collide
bad=polresultant(numerator(f-4*c)*r^0, numerator(f)*r, r); print("special c (resultant) factors: ", factor(bad));
