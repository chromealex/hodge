\\ short model data
sh(E)=[-27*E.c4,-54*E.c6];
toS(E,P)=[36*P[1]+3*E.b2, 108*(2*P[2]+E.a1*P[1]+E.a3)];
fromS(E,Q)=my(x=(Q[1]-3*E.b2)/36); [x, (Q[2]/108-E.a1*x-E.a3)/2];
\\ map point on F (Q-curve isomorphic to twist E^D) to E(K), K=nfinit(t^2-D), sqrt(D)=t
twpt(E,F,D,P,K)={
  my(Q=toS(F,P),c4=E.c4,c6=E.c6,f4=F.c4,f6=F.c6,u2s,X,Y,x,y,ok);
  if(c4!=0&&c6!=0, u2s=[(f6/(D^3*c6))/(f4/(D^2*c4))],
     c4==0, my(r=f6/(D^3*c6)); u2s=[]; foreach([1,-1],s, if(ispower(s*r,3,&w)&&issquare(w)||ispower(s*r,3,&w), u2s=concat(u2s,[w]))),
     my(r=f4/(D^2*c4)); u2s=[]; if(issquare(r,&w), u2s=[w,-w]));
  foreach(u2s,u2,
    x=Q[1]/(u2*D); y=Mod(t,K.pol)*Q[2]/(u2^2*D^2)*(u2/ (if(issquare(u2,&uu),uu^3/u2,1)));
    if(issquare(u2,&uu), y=Mod(t,K.pol)*Q[2]/(uu^3*D^2);
      foreach([y,-y],yy, my(R=[x,yy]); if(lift(yy^2-(x^3-27*c4*x-54*c6))==0, return(fromS(E,R)))));
    \\ u2 may be non-square for j=0/1728 twist ambiguity: skip
  );
  error("twist map failed");
}
\\ saturate at 2 a rank-2 lattice gens in E(K); tors = elltors(EK)
sat2(EK,G)={
  my(T=elltors(EK),tg=T[3],ch=1,cnt=0);
  while(ch, ch=0;
    forvec(v=vector(#G+#tg,i,[0,1]), if(vecsum(v[1..#G])==0, next);
      my(R=[0]); for(i=1,#G, if(v[i],R=elladd(EK,R,G[i])));
      for(j=1,#tg, if(v[#G+j], R=elladd(EK,R,tg[j])));
      my(H); if(ellisdivisible(EK,R,2,&H), my(i=1); while(!v[i],i++); G[i]=H; ch=1; cnt++; break)));
  [G,cnt,T];
}
regK(EK,G)=matdet(matrix(#G,#G,i,j,ellheight(EK,G[i],G[j])));
