K=nfinit(y^2-19);
WQ=readvec("/tmp/wq.txt")[1];
E=concat(readvec("eig_s1.txt"),readvec("eig1000_s1.txt"));
G=[-1,170+39*y,13+3*y,y,4+y,4-y,9+2*y,9-2*y];
qch(d,Q)={if(idealval(K,d,Q)>0,return(0)); if(nfeltpowmodpr(K,d,(idealnorm(K,Q)-1)/2,nfmodprinit(K,Q))==1,1,-1)};
lam(p,rr)={my(r=0);foreach(E,e,if(e[2]==p&&e[1]==p&&(subst(e[3],y,rr)%p==0),r=e[4]));r};
{for(m=0,255,my(d=prod(i=1,8,G[i]^bittest(m,i-1)));my(ok=0,tot=0);
 foreach(WQ,w,my(l=lam(w[1],w[2]));if(l==0,next);my(Q=[q|q<-idealprimedec(K,w[1]),idealval(K,y-w[2],q)>0][1]);
   tot++; if(abs(qch(d,Q)*l-(w[3]+w[4]*sqrt(19)))<1e-6,ok++));
 if(ok>=tot-2,print(m," ",d," ",ok,"/",tot)));}
