\\ Систематический скан «точек Ходжа» у гипергеометрических мотивов (HGM).
\\ Семейства:  G1..G14 — степень 5, вес 4, α = {1/2} ∪ S (тип Гильеры, ряды 1/π²);
\\             C1..C14 — степень 4, вес 3, α = S (14 гипергеометрических CY3-операторов).
\\ S пробегает 14 галуа-устойчивых 4-мультимножеств (CY-список).
\\ Критерий: G — число корней ±p^2 в множителе ≥ 3 (один корень автоматический, O(5));
\\           C — число корней ±p^3 в Λ² ≥ 4 (два автоматических: симплектическая форма + O(5) в Λ²_0).
\\ Лишний корень на доле ≈1/2 простых = RM/Асаи-тип; на всех p = расщепление (аттрактор ранга 2 / GGKP).

{CY = [[1/5,2/5,3/5,4/5],[1/10,3/10,7/10,9/10],[1/2,1/2,1/2,1/2],[1/3,1/3,2/3,2/3],
      [1/4,1/4,3/4,3/4],[1/6,1/6,5/6,5/6],[1/8,3/8,5/8,7/8],[1/12,5/12,7/12,11/12],
      [1/2,1/2,1/3,2/3],[1/2,1/2,1/4,3/4],[1/2,1/2,1/6,5/6],[1/3,2/3,1/4,3/4],
      [1/3,2/3,1/6,5/6],[1/4,3/4,1/6,5/6]];}
fam(k) = if(k<=14, hgminit(concat([1/2],CY[k]), vector(5,i,0)), hgminit(CY[k-14], vector(4,i,0)));
famname(k) = if(k<=14, Str("G",k,":",concat([1/2],CY[k])), Str("C",k-14,":",CY[k-14]));
mult(P,r) = my(m=0); while(subst(P,'x,r)==0, P=P/('x-r); m++); m;
\\ Λ² характ. многочлен по многочлену Q степени 4 (корни α_i)
lam2(Q) = {my(e=vector(5),S=vector(12),L=vector(6),E=vector(7));
  e[1]=1; for(i=1,4, e[i+1]=(-1)^i*polcoef(Q,4-i,'x));
  for(k=1,12, S[k]=sum(i=1,min(k-1,4),(-1)^(i-1)*e[i+1]*S[k-i]) + if(k<=4,(-1)^(k-1)*k*e[k+1],0));
  for(k=1,6, L[k]=(S[k]^2-S[2*k])/2);
  E[1]=1; for(k=1,6, E[k+1]=sum(i=1,k,(-1)^(i-1)*E[k-i+1]*L[i])/k);
  sum(k=0,6,(-1)^k*E[k+1]*'x^(6-k))};
\\ счётчик «лишних» корней в точке z на простом p
cnt(H,deg,z,p) = {my(F=hgmeulerfactor(H,z,p), Q=Pol(Vecrev(F),'x));
  if(poldegree(Q)<deg, return(-1));
  if(deg==5, mult(Q,p^2)+mult(Q,-p^2), my(L=lam2(Q)); mult(L,p^3)+mult(L,-p^3))};
good(z,p) = !(valuation(numerator(z),p) || valuation(denominator(z),p) || valuation(numerator(z-1),p));
\\ [g, t, nsplitZ]: g = #p с лишними корнями, t = #хороших p, s = #p, где множитель распадается над Z (2+2 / 1+…)
stat(H,deg,z,P0,P1) = {my(g=0,t=0,thr=if(deg==5,3,4)); forprime(p=P0,P1, if(!good(z,p), next);
   my(c=cnt(H,deg,z,p)); if(c<0,next); t++; if(c>=thr, g++)); [g,t]};
\\ скан списка точек ZL для семейства k: предфильтр p∈[7,P1], подтверждение до P2
scanfam(k, ZL, P1, P2, gmin) = {my(H=fam(k), deg=if(k<=14,5,4), out=List());
  for(i=1,#ZL, my(z=ZL[i]); if(z==0||z==1, next); my(r=stat(H,deg,z,7,P1));
     if(r[1]>=gmin, my(r2=stat(H,deg,z,7,P2)); if(r2[1] >= r2[2]/4, listput(out,[z,r2]))));
  Vec(out)};
\\ Критерий расщепления (C-семейства): множитель степени 4 приводим над Z (2+2: аттрактор ранга 2 / GGKP).
redZ(H,z,p) = {my(Q=Pol(Vecrev(hgmeulerfactor(H,z,p)),'x)); if(poldegree(Q)<4, return(-1)); #factor(Q)[,1]>1};
stats(H,z,P0,P1) = {my(g=0,t=0); forprime(p=P0,P1, if(!good(z,p), next); my(c=redZ(H,z,p)); if(c<0,next); t++; g+=c); [g,t]};
scansplit(k, ZL, P1, P2, gmin) = {my(H=fam(k), out=List());
  for(i=1,#ZL, my(z=ZL[i]); if(z==0||z==1, next); my(r=stats(H,z,7,P1));
     if(r[1]>=gmin, my(r2=stats(H,z,7,P2)); if(r2[1] >= r2[2]/4, listput(out,[z,r2]))));
  Vec(out)};
