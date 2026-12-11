\\ After param.gp: local squareclass profiles of rational trace points (t rational) at bad places 2,3 and 11.
\\ U^11 = w := kap*(t^3+DD)/(t+y)^3 ; x = aa*U ; profile_v = locvec(x - theta) on the L-primes over v.
wt(t) = kap*(t^3+DD)/(Mod(t+y,y^3-DD))^3;
\\ 11th root approximant at a prime p not dividing 11, valid when w is a unit at every E-prime over p
root11(w,p,N) = { my(q=p^N, ex=if(p==2, 3*2^(N+2), 2*p^(3*N+2)), m=lift(Mod(11,ex)^(-1)), num=lift(w), u);
  u = Mod(Mod(1,q)*num, y^3-DD)^m; Mod(lift(lift(u)), y^3-DD) };
isunitat(w,p) = { my(n=norm(w)); valuation(numerator(n),p)==0 && valuation(denominator(n),p)==0 };
\\ index of places
plidx(p,f) = { for(i=1,#PL, if(PL[i][1].p==p && PL[i][1].f==f, return(i))); 0 };
prof_p(t,p) = { my(w=wt(t),u,xx,res=[]); if(!isunitat(w,p),return(0));
  if(denominator(content(lift(w)))%p==0, return(-1));
  u=root11(w,p,60);
  xx = toL(lift(aa*u)) - TH;
  for(i=1,#PL, if(PL[i][1].p==p, res=concat(res,[locvec(xx,PL[i])])));
  res };
\\ 11-adic 11th root in E (x) Q_11 = Q_11[y]/(y^3-DD) for a unit w which is a local 11th power at both places.
padE(w,N) = Mod(subst(lift(w),y,y)*(1+O(11^N)), y^3-DD);
logE(z,N) = { my(s=0, zn=z); for(n=1,3*N, s += (-1)^(n+1)*zn/n; zn*=z); s };
expE(v,N) = { my(s=1, term=1); for(n=1,3*N, term = term*v/n; s+=term); s };
root11at11(w,N) = { my(W=padE(w,N+6), w120=W^120, l=logE(w120-1,N+6), w1=expE(l/120,N+6), tau=W/w1, m=lift(Mod(11,120)^(-1)));
  \\ l must be divisible by 121 (coefficientwise) for an 11th power
  tau^m * expE(l/(120*11),N+6) };
prof11(t) = { my(w=wt(t),u,ul,xx,res=[]); if(!isunitat(w,11),return(0));
  u = root11at11(w,25);
  ul = Mod(apply(c->if(type(c)=="t_PADIC", truncate(c), c), lift(u)), y^3-DD);
  xx = toL(lift(aa*ul)) - TH;
  for(i=1,#PL, if(PL[i][1].p==11, res=concat(res,[locvec(xx,PL[i])])));
  res };
