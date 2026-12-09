\\ MT2: second Mazur-Tate coefficient at prime level m vs tame Mazur-Tate regulator.
\\ Independent implementation (Dec 2026). Height at m: h_m(Q) = -y*d/x mod m for Q reducing to O mod m,
\\ Q in E^0 at bad primes, d = sqrt(denominator(x))  (idele-class derivation, see README.md).
inE0(E,P,l)={my(x,y); if(P==[0],return(1)); x=P[1];y=P[2]; if(valuation(x,l)<0,return(1));
  !(valuation(2*y+E.a1*x+E.a3,l)>0 && valuation(3*x^2+2*E.a2*x+E.a4-E.a1*y,l)>0)};
goodpt(Q)={for(k=1,#BAD, if(!inE0(E,Q,BAD[k]),return(0))); 1};
lin(c,P,t)=elladd(E,elladd(E,ellmul(E,P[1],c[1]),ellmul(E,P[2],c[2])),t);
setup(v,L=0)={my(r,c,Lat,T,ok,tt,P);
  E=ellminimalmodel(ellinit(v)); NE=ellglobalred(E)[1]; BAD=factor(NE)[,1]~;
  if(L==0, r=ellrank(E); L=ellsaturation(E,r[4],300)); GENS=concat(L,elltors(E)[3]);
  if(#L!=2, error("rank points ",L));
  c=qflllgram(ellheightmatrix(E,L)); P=[lin(c[,1],L,[0]),lin(c[,2],L,[0])];
  TOR=elltors(E)[3]; T=concat([[0]],vector(#TOR,k,0)); T=[[0]];
  \\ all torsion points
  my(ts=[[0]]); for(k=1,#TOR, my(o=elltors(E)[2][k],nw=[]); for(s=1,#ts, for(e=1,o-1, nw=concat(nw,[elladd(E,ts[s],ellmul(E,TOR[k],e))]))); ts=concat(ts,nw)); TS=ts;
  T0=select(t->goodpt(t),TS);
  Lat=List(); BT=Map();
  for(i=-12,12,for(j=-12,12, if([i,j]!=[0,0], for(s=1,#TS, Q=lin([i,j],P,TS[s]); if(goodpt(Q), listput(Lat,[i;j]); break)))));
  Lat=mathnf(matconcat(Vec(Lat))); I0=matdet(Lat);
  B0=vector(2,k, my(q); for(s=1,#TS, q=lin(Lat[,k],P,TS[s]); if(goodpt(q),break)); q);
  if(TW==0, [MS,XP]=msfromell(E,1), my(E0=ellinit(TW[1])); [MS,XP]=msfromell(E0,1));
  [NE,I0,#TS,#T0,matdet(ellheightmatrix(E,P)),ellglobalred(E)[3]]};
\\ points of A=<B0>+T0 that reduce to O mod m: lattice L' of free coords, plus a torsion lift per vector
red(Q,m)=if(Q==[0],[0],[Mod(Q[1],m),Mod(Q[2],m)]);
inTbar(Em,q,m)={for(s=1,#T0, if(ellsub(Em,q,red(T0[s],m))==[0], return(s))); 0};
kerlat(m)={my(Em=ellinit(E,m),G1=red(B0[1],m),G2=red(B0[2],m),o1,rel=List(),q,s,found);
  o1=1; while(!inTbar(Em,ellmul(Em,G1,o1),m), o1++); listput(rel,[o1;0]);
  found=0; for(j=1,10^7, q=ellmul(Em,G2,j);
    for(i=0,o1-1, if(inTbar(Em,elladd(Em,q,ellmul(Em,G1,i)),m), listput(rel,[i;j]); found=1; break)); if(found,break));
  [mathnf(matconcat(Vec(rel))),Em]};
kpt(c,m)={my(q=lin(c,B0,[0]),s,t); for(s=1,#T0, t=elladd(E,q,T0[s]); if(t!=[0] && valuation(denominator(t[1]),m)>0, return(t))); error("no lift")};
hm(Q,m)={my(x=Q[1],y=Q[2],d=sqrtint(denominator(x))); if(valuation(d,m)<1,error("not in kernel")); Mod(-y*d/x,m)};
TW=0;
\\ TW=[base curve, D]: E = twist of base by kronecker(D,.), symbols via sum over b mod D (scaled by g(chi)=sqrt(D))
SYM(r)=if(TW==0, mseval(MS,XP,[r,oo]), sum(b=1,TW[2]-1, my(k=kronecker(TW[2],b)); if(k, k*mseval(MS,XP,[r+b/TW[2],oo]),0)));
\\ size of the image of E(Q) in E(F_m) (BFS on generated subgroup)
imgsize(Em,m)={my(S=Map(),fr=List([[0]]),g=apply(P->red(P,m),GENS),n=1,q,cur); mapput(S,[0],1);
  while(#fr, cur=fr[#fr]; listpop(fr); for(k=1,#g, q=elladd(Em,cur,g[k]); if(!mapisdefined(S,q), mapput(S,q,1); n++; listput(fr,q)))); n};
dlg(z,g,N)=lift(znlog(z,g))%N;
mt2(m)={my(K,Em,g,N=(m-1)/2,c,xt,s0,s1,ell,R,Q,Gm,k);
  [K,Em]=kerlat(m); Gm=qflllgram(K~*ellheightmatrix(E,B0)*K); K=K*Gm;
  Q=[kpt(K[,1],m),kpt(K[,2],m)]; Q=concat(Q,[elladd(E,Q[1],Q[2])]);
  g=znprimroot(m);
  ell=vector(3,i,dlg(hm(Q[i],m),g,N));
  R=4*ell[1]*ell[2]-(ell[3]-ell[1]-ell[2])^2;
  c=vector(m-1,a,SYM(a/m)); s0=vecsum(c);
  xt=0; s1=0; for(a=1,m-1, k=dlg(Mod(a,m),g,N); s1+=c[a]*k; xt+=c[a]*binomial(k,2));
  [m,N,s0,s1%N,xt,R%N,matdet(K),ellcard(Em),imgsize(Em,m)]};
\\ scaling of msfromell symbol vs real period: lambda with [r]^+_{true}= lambda * c(r)
calib()={my(q,chi,S,Lq,Et);
  forprime(q=5,500, if(q%4==1 && NE%q, S=sum(a=1,q-1,kronecker(a,q)*SYM(a/q));
    if(S!=0, Et=ellinit(elltwist(E,q)); Lq=lfun(Et,1); return([q, S, Lq*sqrt(q)/E.omega[1]/S, E.disc>0]))))};

\\ ---- composite level n = l1*l2, coefficients mod p (p | l1-1, p | l2-1) ----
kerlat2(l1,l2)={my(n=l1*l2,Em1=ellinit(E,l1),Em2=ellinit(E,l2),ok,rel=List(),q);
  \\ brute force over a box: lattice of v with v.B0 + t in kernel mod l1 and l2 (some t in T0)
  my(img=Map(),G=[red(B0[1],l1),red(B0[2],l1),red(B0[1],l2),red(B0[2],l2)]);
  \\ kernel of Z^2 -> E(F_l1) x E(F_l2) (mod torsion reductions): via kernels mod each prime
  my(K1=kerlat(l1)[1],K2=kerlat(l2)[1]);
  \\ intersection of the two lattices
  my(M=matkerint(concat(K1,-K2))); mathnf(K1*M[1..2,])};
kpt2(c,l1,l2)={my(q=lin(c,B0,[0]),t); for(s=1,#T0, t=elladd(E,q,T0[s]); if(t!=[0] && valuation(denominator(t[1]),l1)>0 && valuation(denominator(t[1]),l2)>0, return(t))); error("no lift2")};
mt2c(l1,l2,p)={my(n=l1*l2,K,Gm,Q,g1=znprimroot(l1),g2=znprimroot(l2),h,L1,L2,b,R12,M12,ca,a,I,j,Em1=ellinit(E,l1),Em2=ellinit(E,l2));
  K=kerlat2(l1,l2); Gm=qflllgram(K~*ellheightmatrix(E,B0)*K); K=K*Gm; I=matdet(K);
  Q=[kpt2(K[,1],l1,l2),kpt2(K[,2],l1,l2)]; Q=concat(Q,[elladd(E,Q[1],Q[2])]);
  L1=vector(3,i,lift(znlog(hm(Q[i],l1),g1))); L2=vector(3,i,lift(znlog(hm(Q[i],l2),g2)));
  \\ pairing logs: b11=2h1, b22=2h2, b12=h3-h1-h2 (componentwise)
  my(B1=[2*L1[1],2*L1[2],L1[3]-L1[1]-L1[2]],B2=[2*L2[1],2*L2[2],L2[3]-L2[1]-L2[2]]);
  R12=B1[1]*B2[2]+B2[1]*B1[2]-2*B1[3]*B2[3];
  M12=0; for(a=1,n-1, if(gcd(a,n)==1, M12+=SYM(a/n)*lift(znlog(Mod(a,l1),g1))*lift(znlog(Mod(a,l2),g2))));
  j=ellcard(Em1)*ellcard(Em2)/I;
  [l1,l2,p,I%p,denominator(j)%p,numerator(j)%p,(numerator(M12)*I*denominator(j))%p,(R12*numerator(j)*denominator(M12))%p]};
