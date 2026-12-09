\\ Списки точек: ящик ±a/b (a,b<=NB), степени ±(a/b)^k (k=2,3,4,6; a,b<=NP), S-единицы ±2^i3^j5^k7^l высоты <= HS.
pts(NB,NP,HS) = {my(L=List());
  for(a=1,NB, for(b=1,NB, if(gcd(a,b)==1, listput(L,a/b); listput(L,-a/b))));
  foreach([2,3,4,6], k, for(a=1,NP, for(b=1,NP, if(gcd(a,b)==1 && a*b>1, listput(L,(a/b)^k); listput(L,-(a/b)^k)))));
  my(E=[2,3,5,7], m=vector(4,i,floor(log(HS)/log(E[i]))));
  forvec(v=vector(4,i,[-m[i],m[i]]), my(u=prod(i=1,4,E[i]^v[i])); if(max(numerator(u),denominator(u))<=HS, listput(L,u); listput(L,-u)));
  L=Set(Vec(L)); select(z->z!=0&&z!=1&&z!=-1, L)};
