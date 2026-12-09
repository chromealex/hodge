\\ Форма эйлерова множителя V: сколько корней ±p² (кратность) — сравнение ψ=5/3 с контрольными w.
default(parisize, 4*10^8);
H = hgminit([2,3,6],[1,1,1,1,1]);
shape(z) = {my(cnt=vector(6)); forprime(p=5, 200, if(valuation(numerator(z),p)||valuation(denominator(z),p)||valuation(numerator(z-1),p), next);
   my(C=Pol(Vecrev(hgmeulerfactor(H,z,p)),'x), m=0, P=C);
   while(subst(P,'x,p^2)==0, P=P/('x-p^2); m++); while(subst(P,'x,-p^2)==0, P=P/('x+p^2); m++);
   cnt[m+1]++); cnt};
L = [[15625/729,"psi=5/3 (j=8000)"], [(1000/1728)^2,"j=1000 (ne CM)"], [(5000/1728)^2,"j=5000"], [(54000/1728)^2,"j=54000 CM"], [(-3375/1728)^2,"j=-3375 CM"], [(-32768/1728)^2,"j=-32768 CM"], [(65/56)^6,"psi=65/56"], [7/3,"w=3/7 (ne kvadrat)"], [11/2,"w=2/11"]];
foreach(L, P, print(P[2], ":  #p s k kornyami +-p^2, k=0..5: ", shape(P[1])));
quit
