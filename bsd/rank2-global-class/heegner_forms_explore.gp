default(realprecision,32);
N=18496; D=-111; l=19; Dl=D*l^2;
E=ellinit([0,0,0,-1156,0]);
print("h(Dl)=",qfbclassno(Dl));
\\ beta: beta^2 = Dl mod 4N
beta=-1; for(b=0,2*N-1, if((b^2-Dl)%(4*N)==0, beta=b; break)); print("beta=",beta);
\\ enumerate reduced primitive forms
L=List(); amax=sqrtint(-Dl\3)+1;
for(a=1,amax, for(b=-a+1,a, if((b^2-Dl)%(4*a)==0, c=(b^2-Dl)/(4*a); if(c>=a && gcd([a,b,c])==1 && !(b<0 && (a==c)), listput(L,[a,b,c])))));
print("#forms=",#L);
\\ Heegner representatives: need gcd(a,N)=1; move within class if needed
Qred=vector(#L,i,qfbred(Qfb(L[i][1],L[i][2],L[i][3])));
fidx(g)={my(r=qfbred(g)); for(i=1,#Qred, if(Qred[i]==r, return(i))); 0};
H=vector(#L); found=0;
for(k=1,2000, if(found==#L, break); forstep(B=beta,beta+2*N*k-1,2*N, if((B^2-Dl)%(4*N*k)==0, my(C=(B^2-Dl)/(4*N*k)); if(gcd([N*k,B,C])==1, my(i=fidx(Qfb(N*k,B,C))); if(i && H[i]==0, H[i]=[N*k,B,C]; found++)))));
print("found ",found); print("maxk=",vecmax(vector(#H,i,if(H[i],H[i][1]/N,0))));
an=ellan(E,600000);
phi(f)={my(A=f[1],B=f[2],tau=(-B+sqrt(Dl))/(2*A),q=exp(2*Pi*I*tau),y=imag(tau),n=ceil(30*log(10)/(2*Pi*y)),s=0.,qn=1.);
  if(n>#an,error("need more an ",n)); for(k=1,n, qn*=q; s+=an[k]/k*qn); s};
Z=vector(#H,i,phi(H[i]));
\\ Galois structure: classes as Qfb, reduced
Q=vector(#L,i,qfbred(Qfb(L[i][1],L[i][2],L[i][3])));
idx(g)={my(r=qfbred(g)); for(i=1,#Q, if(Q[i]==r, return(i))); error("noidx")};
\\ kernel of Pic(O_l)->Pic(O_F): via bnf
bnf=bnfinit(x^2+111,1); w=Mod(x,x^2+111);
img(f)={my(a=f[1],b=f[2]); \\ ideal [a,(-b+sqrt(Dl))/2] extended to O_F; sqrt(Dl)=19*sqrt(-111)
  my(I=idealhnf(bnf,a,(-b+19*x)/2)); bnfisprincipal(bnf,I,0)};
ker=[i | i<-[1..#L], img(L[i])==vector(#bnf.cyc,j,0)~];
print("#kernel=",#ker);
ordr(g)={my(e=Qfb(1,1,(1-Dl)/4), h=g, k=1); while(qfbred(h)!=e, h=qfbcomp(h,g); k++); k};
gen=0; for(j=1,#ker, if(ordr(Q[ker[j]])==20, gen=Q[ker[j]]; break)); print("gen of G_l: ",gen);
\\ coset reps of G_l: one per Pic(O_F) class
reps=List(); seen=List();
for(i=1,#L, my(c=img(L[i])); if(!setsearch(Set(seen),c), listput(seen,c); listput(reps,i)));
print("#reps=",#reps);
\\ P_l = sum_tau sum_{i=1}^{l} i * sigma^i(tau y) ; sigma acts by composing with gen
zP=0; sigpow=vector(l+1); g=Qfb(1,1,(1-Dl)/4);
for(i=0,l, sigpow[i+1]=g; g=qfbcomp(g,gen));
for(t=1,#reps, for(i=1,l, zP+=i*Z[idx(qfbcomp(Q[reps[t]],sigpow[i+1]))]));
zT=vecsum(Z);
print("zTrace=",zT); print("zP=",zP);
\\ compare with lattices of isogeny class
M=ellisomat(E,,1); C=M[1];
for(k=1,#C, my(Ek=ellinit(C[k]), om=Ek.omega, uv, w1=om[1], w2=om[2]);
  for(c=1,2, uv=matsolve([real(w1),real(w2);imag(w1),imag(w2)],[real(zT/c);imag(zT/c)]);
    print(k," ",ellglobalred(Ek)[1]," c=",c," trace coords*4=",4*uv~, " j=",Ek.j)));
writebin("Z.bin",[Z,H,L]);
