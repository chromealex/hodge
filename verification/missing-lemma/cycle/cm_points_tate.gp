\\ Механизм ROW12: CM-точка u = 1728/j класса Клаузена 3F2(1/6,1/2,5/6) даёт w = u² для Дворка.
\\ ψ = 5/3: j = 8000, u = 27/125, w = u² = (3/5)^6.  Проверяем другие рациональные CM j:
\\ есть ли у V(X_w) при w = (1728/j)² тейтовский корень ±p² во всех хороших p (z = 1/w в нормировке PARI).
default(parisize, 4*10^8);
H = hgminit([2,3,6],[1,1,1,1,1]);
JS = [1728, 8000, 54000, 287496, 16581375, -3375, -32768, -884736, -12288000, -884736000, -147197952000, -262537412640768000];
bd(z,p) = valuation(numerator(z),p) || valuation(denominator(z),p) || valuation(numerator(z-1),p);
test(j) = {my(z=(j/1728)^2, good=0, tot=0, C);
  if(z==1, return);
  forprime(p=5, 150, if(bd(z,p), next);
     C = Pol(Vecrev(hgmeulerfactor(H,z,p)),'x);
     tot++; if(subst(C,'x,p^2)==0 || subst(C,'x,-p^2)==0, good++));
  print("j=", j, "  w=(1728/j)^2=", 1/z, "   p with Tate root: ", good, "/", tot);}
foreach(JS, j, test(j));
\\ контроль: не-CM j
foreach([1000, 5000, 9261, -1000], j, test(j));
quit
