\\ AR68: exact characteristic-polynomial upper bounds for simultaneous congruences.
\\ GP runtime not tested in assistant environment. A positive bound is NOT a survivor count.
read("beal-search/ar67-modular.gp");
ar68poly(A,S) = {
  my(n=matsize(A)[1],J=matid(n),G=J);
  for(i=1,#S,G=G*(A-S[i]*J));
  return(G);
};
ar68zero(H) = {
  my(P,n=matsize(H)[1],m=0);
  if(gcd(denominator(H),11)==1,
    P=lift(charpoly(Mod(H,11))),
    P=charpoly(H);
    ar67assert(denominator(P)==1,"nonintegral exact characteristic polynomial");
    P=lift(Mod(P,11))
  );
  ar67assert(poldegree(P)==n&&pollead(P)==1,"characteristic polynomial dimension");
  while(m<n&&polcoef(P,m)%11==0,m++);
  return(m);
};
ar68level(N,qs,sets) = {
  my(mf,Ts,G,n,goal,best,H,weights,m,used=0);
  goal=if(N==1350,0,2);
  mf=mfinit([N,2],0);n=mfdim(mf);
  ar67assert(n==if(N==1350,26,152),"newspace dimension mismatch");
  print("AR68_LEVEL_START ",[N,n,goal]);
  Ts=mfheckemat(mf,qs);
  ar67assert(#Ts==#qs,"missing Hecke operators");
  for(i=1,#qs,
    ar67assert(matsize(Ts[i])==[n,n],"Hecke matrix shape");
    for(j=1,i-1,ar67assert(Ts[i]*Ts[j]==Ts[j]*Ts[i],"noncommuting operators"))
  );
  G=vector(#qs,i,ar68poly(Ts[i],sets[i]));
  best=n;
  \\ Test individual operators first.
  for(i=1,#qs,
    m=ar68zero(G[i]); used++;
    ar67assert(m>=goal,"known boundary lower bound violated");
    best=min(best,m);print("AR68_SINGLE ",[N,qs[i],m,best]);
    if(best==goal,break)
  );
  \\ Evaluate several deterministic scalar combinations. Accidental zeros allowed.
  if(best>goal,
    for(t=0,10,
      weights=vector(#qs,i,lift(Mod(t,11)^(i-1)));
      H=sum(i=1,#qs,weights[i]*G[i]);
      m=ar68zero(H);used++;
      ar67assert(m>=goal,"known boundary lower bound violated");
      best=min(best,m);print("AR68_COMBINATION ",[N,weights,m,best]);
      if(best==goal,break)
    )
  );
  print("AR68_LEVEL_COMPLETE ",[N,best,goal,used]);
  return(best);
};
ar68run() = {
  my(qs=[7,13,17,19,23],sets,b1,b2,ell);
  sets=vector(#qs,i,ar67allowed(5,qs[i]));
  ar67assert(sets==vector(#qs,i,ar67allowed(25,qs[i])),"trace sets mismatch");
  for(i=1,#qs,print("AR68_TRACE_SET ",[qs[i],sets[i]]));
  forstep(d=5,25,20,
      ell=ellinit([0,0,0,0,-d]);
      ar67assert(ellglobalred(ell)[1]==10800,"CM boundary conductor mismatch");
      for(i=1,#qs,ar67assert(setsearch(sets[i],lift(Mod(ellap(ell,qs[i]),11))),"CM boundary trace missing"))
  );
  b1=ar68level(1350,qs,sets);b2=ar68level(10800,qs,sets);
  print("AR68_COMPLETE ",[b1,b2]);
  if(b1==0&&b2==2,print("AR68_ONLY_CM_CANDIDATES"),print("AR68_UPPER_BOUNDS_ONLY"));
  return([b1,b2]);
};
