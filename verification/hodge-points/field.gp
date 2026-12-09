\\ Для точки z: множество p с лишними корнями и поиск дискриминанта D, объясняющего его (p инертно в Q(√D)).
flags(k,z,P0,P1) = {my(H=fam(k),deg=if(k<=14,5,4),thr=if(deg==5,3,4),F=List(),G=List()); forprime(p=P0,P1, if(!good(z,p),next);
   my(c=cnt(H,deg,z,p)); if(c<0,next); listput(G,p); if(c>=thr, listput(F,p))); [Vec(F),Vec(G)]};
bestD(FG) = {my(F=FG[1],G=FG[2],best=[0,0,0]); forstep(D=-400,400,1, if(D==0||D==1||!isfundamental(D),next);
   my(m=0); for(i=1,#G, my(p=G[i], inF=setsearch(F,p)>0, inert=(kronecker(D,p)==-1)); if(inF==inert, m++));
   if(m>best[1], best=[m,D,#G])); best};
\\ Знаковый тест ранг-1 слагаемого χ(-2): на p с ровно одним корнем ±p^2 его знак ε_p; ищем D с ε_p = (D/p) для всех таких p.
signs(k,z,P0,P1) = {my(H=fam(k),E=List()); forprime(p=P0,P1, if(!good(z,p),next);
   my(Q=Pol(Vecrev(hgmeulerfactor(H,z,p)),'x)); if(poldegree(Q)<5,next);
   my(a=mult(Q,p^2), b=mult(Q,-p^2)); if(a+b==1, listput(E,[p,if(a,1,-1)]))); Vec(E)};
signD(E) = {my(best=[0,0,#E]); forstep(D=-500,500,1, if(D==0||!(D==1||isfundamental(D)),next);
   my(m=sum(i=1,#E, kronecker(D,E[i][1])==E[i][2])); if(m>best[1],best=[m,D,#E])); best};
