Gone(r)=vector(r,i,if(i==1,Mod(1,PH),Mod(0,PH)));
Gmul(A,B,r,Ev)= my(C=vector(2*r-1,i,Mod(0,PH))); for(i=1,r,for(j=1,r, C[i+j-1]+=A[i]*B[j])); forstep(k=2*r-1,r+1,-1, for(i=1,r, C[k-r+i-1]+=C[k]*Ev[i]); C[k]=0); Mred(vector(r,i,C[i]));
Gpow(A,e,r,Ev)= my(R=Gone(r), B=A); while(e, if(e%2, R=Gmul(R,B,r,Ev)); B=Gmul(B,B,r,Ev); e=e\2); R;
Ginv(A,r,Ev,q)= my(T=Gpow(A,q-2,r,Ev), one=Gone(r)); for(k=1,8, T=Gmul(T, 2*one-Gmul(A,T,r,Ev), r,Ev)); T;
Gmat(X,r,Ev)= my(Mt=matrix(r,r), e, col); for(j=1,r, e=vector(r,i,if(i==j,Mod(1,PH),Mod(0,PH))); col=Gmul(X,e,r,Ev); for(i=1,r, Mt[i,j]=Mod(subst(lift(col[i]),y,zz),Lpol))); Mt;
Gcbrt(c,r,Ev,q)= my(X=Gpow(c, lift(Mod(1/3,q-1)), r, Ev), D); for(it=1,10, D=Gmul(Gmul(X,X,r,Ev),X,r,Ev)-c; X=Mred(X-Gmul(D, Ginv(3*Gmul(X,X,r,Ev),r,Ev,q), r,Ev))); D=Gmul(Gmul(X,X,r,Ev),X,r,Ev)-c; [X, vecmin(vector(r,i,if(D[i]==0,10^6,nfeltval(K,lift(D[i]),Pv))))];
