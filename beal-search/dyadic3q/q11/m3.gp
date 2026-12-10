Mred(A)= vector(#A,i,red(A[i]));
Mmul(A,B,r,E)= my(C=vector(2*r-1,i,Mod(0,PH))); for(i=1,r,for(j=1,r, C[i+j-1]+=A[i]*B[j])); forstep(k=2*r-1,r+1,-1, C[k-r]+=C[k]*E; C[k]=0); Mred(vector(r,i,C[i]));
Mpow(A,e,r,E)= my(R=vector(r,i,if(i==1,Mod(1,PH),Mod(0,PH))), B=A); while(e, if(e%2, R=Mmul(R,B,r,E)); B=Mmul(B,B,r,E); e=e\2); R;
Mcbrt(c,r,E)= my(c0=lift(Mod(subst(lift(c[1]),y,1),11)), x0, t, X, D); if(c0==0, return(0)); x0=lift(sqrtn(Mod(c0,11),3)); t=lift(Mod(1/(3*x0^2),11^M)); X=vector(r,i,if(i==1,Mod(x0,PH),Mod(0,PH))); for(it=1,8*r*M+20, D=Mmul(Mmul(X,X,r,E),X,r,E)-c; X=Mred(X-t*D)); D=Mmul(Mmul(X,X,r,E),X,r,E)-c; [X, vecmin(vector(r,i,if(D[i]==0,10^6,nfeltval(K,lift(D[i]),Pv))))];
Mimg(X,r,E)= my(Mt=matrix(r,r), e=vector(r), col); for(j=1,r, e=vector(r,i,if(i==j,Mod(1,PH),Mod(0,PH))); col=Mmul(X,e,r,E); for(i=1,r, Mt[i,j]=Mod(subst(lift(col[i]),y,zz),Lpol))); matdet(th*matid(r)-Mt);
