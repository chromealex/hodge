E=ellinit([0,0,0,-1156,0]); P1=[-16,120]; P2=[-2,48];
hr(X,p,r,g)={ my(Er=ellinit(E,r), dX=sqrtint(denominator(X[1])), Xr=[Mod(X[1],r),Mod(X[2],r)], n=ellcard(Er), Y=ellmul(Er,Xr,lift(Mod(1,n)/p)), psi=elldivpol(E,p));
  if(Y==[0],error("O")); znlog(Mod(subst(psi,x,lift(Y[1])),r)/Mod(dX,r), Mod(g,r)) % p };
test(p,rs)={ foreach(rs,v, my(r=v[1],g=v[2],m2=v[3]); my(n=ellcard(ellinit(E,r)));
  if(n%p==0, next); my(ok=1); foreach([P1,P2],P, if(denominator(P[1])%r==0, ok=0)); if(!ok,next); if(r==2||r==17,next);
  my(X1=elladd(E,P1,P1), X2=elladd(E,P2,P2), X3=elladd(E,X1,X2));
  my(h1,h2,h3); iferr(h1=hr(X1,p,r,g); h2=hr(X2,p,r,g); h3=hr(X3,p,r,g), e, print(r," reduces to O, skip"); next);
  my(a11=Mod(2*h1,p), a22=Mod(2*h2,p), a12=Mod(h3-h1-h2,p), D=a11*a22-a12^2);
  print(r," #E=",n," h=",[h1,h2,h3]," det=",lift(D)," M2=",m2, if(D!=0, Str(" ratio M2/(#E*det)=",lift(Mod(m2,p)/(n*D))),"")))};
