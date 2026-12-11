K=nfinit(y^2-19);
UQ=readvec("/tmp/uq.txt")[1];
E=concat(readvec("eig_s1.txt"),readvec("eig1000_s1.txt"));
G=[-1,170+39*y,13+3*y,y,4+y,4-y,9+2*y,9-2*y];
qch(d,p,g)={my(Q);foreach(idealprimedec(K,p),q,if(idealval(K,g,q)>0,Q=q)); if(idealval(K,d,Q)>0,return(0)); if(nfeltpowmodpr(K,d,(idealnorm(K,Q)-1)/2,nfmodprinit(K,Q))==1,1,-1)};
\\ group split primes
{if(0,for(m=0,255,my(d=prod(i=1,8,G[i]^bittest(m,i-1)));my(ok=0,bad=0,tot=0);
 for(i=1,#E,my(e=E[i]);if(e[1]!=e[2]||e[1]>#UQ,next);my(p=e[1]);
   my(j=[k|k<-[1..#E],E[k][2]==p&&E[k][1]==p&&k!=i]); if(#j!=1||j[1]<i,next); my(f=E[j[1]]);
   my(v=qch(d,p,e[3])*e[4]+qch(d,p,f[3])*f[4]); tot++; if(abs(v-UQ[p])<1e-6,ok++));
 if(ok>=tot-1,print(m," ",d," ",ok,"/",tot))));}
