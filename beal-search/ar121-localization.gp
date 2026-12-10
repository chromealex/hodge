\\ AR121: explicit local membership map on the absolute root field.
\\ Use GP with large stack; no unconditional rank conclusion without certification.
P33=x^33-420006*x^22+112500900012*x^11-8;
D33=2^30*3^33*5^22*11^31;
ar121_assert(b,msg)=if(!b,error(msg));
ar121_mod2(M)=M*Mod(1,2);
ar121_rank(M)=matrank(ar121_mod2(M));
ar121_log(nf,bid,u)=lift(ideallog(nf,u,bid))%2;
ar121_pick(v,e,f)={
 my(w=select(t->t[3]==e&&t[4]==f,v));
 ar121_assert(#w==1,"prime identification");w[1]
};
ar121_unit(nf,pr,uniform,a)={
 my(v=nfeltval(nf,a,pr),u=nfeltdiv(nf,a,nfeltpow(nf,uniform,v)));
 ar121_assert(nfeltval(nf,u,pr)==0,"unit normalization");
 [v%2,u]
};
ar121_odd(nf,pr,uniform,bid,a)={
 my(v=ar121_unit(nf,pr,uniform,a),z=ar121_log(nf,bid,v[2]));
 ar121_assert(#z==1,"odd unit dimension");[v[1],z[1]]
};
ar121_dyadic(nf,pr,ro,X)={
 my(d=pr[4],bid=idealstar(nf,idealpow(nf,pr,23),1,2),H,L);
 ar121_assert(pr[3]==11&&#bid.cyc==11*d+1&&vecmin(bid.cyc)==2&&vecmax(bid.cyc)==2,"dyadic unit group");
 H=Mat(vector(5*d,j,ar121_log(nf,bid,1+if((j-1)%d==0,1,X)*ro^(13+2*((j-1)\d)))));
 ar121_assert(ar121_rank(H)==5*d,"dyadic generator rank");
 L=lift(matker(ar121_mod2(H~)))~;
 ar121_assert(matsize(L)==[6*d+1,11*d+1]&&ar121_rank(L)==6*d+1&&ar121_mod2(L*H)==0*Mod(1,2)*L*H,"dyadic annihilator");
 [pr,bid,L]
};
ar121_context(nf)={
 my(T=nf.pol,ro=Mod(nfisincl(P33,nf,1),T),X=Mod(nfisincl(x^3-5,nf,1),T),ep,al,pi,th,v2,v3,v11,w3,w11,b3,b11,seen=vector(3),q,rr,pols);
 ar121_assert(nf.disc==D33&&nf.sign==[1,16]&&X^3==5,"field");
 ep=1-4*X+2*X^2;al=ep/ro^2;pi=X-2;th=12/ro^2;
 ar121_assert(ro^11==2*ep^5&&al^11==ep/4&&pi^3==-3*ep,"field embedding");
 v2=idealprimedec(nf,2);v3=idealprimedec(nf,3);v11=idealprimedec(nf,11);
 v2=[ar121_pick(v2,11,1),ar121_pick(v2,11,2)];
 pols=[x+1,x^5+2*x^3+2*x^2+2*x+1,x^5+2*x^4+2*x^3+2*x^2+1];
 w3=vector(3);
 for(i=1,#v3,
   q=v3[i];rr=nfmodpr(nf,th/pi^3,nfmodprinit(nf,q));
   for(j=1,3,if(subst(pols[j],x,rr)==0,
     ar121_assert(!seen[j],"duplicate 3 factor");seen[j]=1;w3[j]=q;
   ));
 );
 ar121_assert(seen==[1,1,1],"ordered 3 primes");
 w11=[ar121_pick(v11,1,1),ar121_pick(v11,10,1),ar121_pick(v11,11,2)];
 b3=vector(3,i,idealstar(nf,w3[i],1,2));b11=vector(3,i,idealstar(nf,w11[i],1,2));
 rr=nfbasistoalg(nf,w11[3][2]);
 ar121_assert(nfeltval(nf,rr,w11[3])==1,"quadratic 11 uniformizer");
 ar121_assert(nfeltval(nf,1+al,w11[2])==1,"cyclotomic uniformizer");
 ar121_assert(vector(3,i,nfeltval(nf,pi,w3[i]))==[1,1,1],"3 uniformizers");
 [ro,X,ep,al,pi,vector(2,i,ar121_dyadic(nf,v2[i],ro,X)),w3,b3,w11,b11,[11,1+al,rr]]
};
ar121_col(nf,C,a)={
 my(out=List(),z,w,b,vs,us);
 for(i=1,2,
   z=ar121_unit(nf,C[6][i][1],C[1],a);
   b=ar121_log(nf,C[6][i][2],z[2]);
   listput(out,z[1]);
   w=lift(ar121_mod2(C[6][i][3]*b));
   for(j=1,#w,listput(out,w[j]));
 );
 z=vector(3,i,ar121_odd(nf,C[7][i],C[5],C[8][i],a));
 vs=vector(3,i,z[i][1]);us=vector(3,i,z[i][2]);
 listput(out,sum(i=1,3,vs[i])%2);
 for(i=1,3,listput(out,(us[i]+vs[(i+1)%3+1])%2));
 z=vector(3,i,ar121_odd(nf,C[9][i],C[11][i],C[10][i],a));
 listput(out,(z[1][1]+z[2][1])%2);
 listput(out,z[1][2]);listput(out,z[2][2]);listput(out,z[3][1]);listput(out,z[3][2]);
 listput(out,if(nfeltnorm(nf,a)<0,1,0));
 ar121_assert(#out==32,"output dimension");Vec(out)~
};
ar121_factcol(nf,C,F)={
 my(v=vectorv(32));
 for(i=1,matsize(F)[1],if(F[i,2]%2,v+=ar121_col(nf,C,F[i,1])));
 v%2
};
ar121_selftest(nf,C)={
 my(X=C[2],ep=C[3],ro=C[1],l=-4-X+2*X^2,V,A);
 V=[-1,ep,X-2,l,11/l,3*(ro^2/ep-1)];
 A=Mat(vector(#V,i,ar121_col(nf,C,V[i])));
 ar121_assert(ar121_rank(A)==5&&A[,6]==vectorv(32),"known point and base rank");
 print("AR121_SELFTEST_MATRIX ",A);
 print("AR121_SELFTEST_COMPLETE");
};
\\ Global source: ordinary units, 2-torsion principalizations, and
\\ parity vectors of S-primes whose class lies in twice the class group.
ar121_principal(B,J)={
 my(z=bnfisprincipal(B,J,5));
 ar121_assert(!z[1]&&type(z[2])=="t_MAT","principalization");
 z[2]
};
ar121_globals(B,C)={
 my(S=concat(C[7],C[9]),h=B.cyc,G=B.gen,k=#h,U=bnfunits(B)[1],
     L=List(),A,classes,even,parityRank=0,parityBasis=vector(6),chosen=List(),z,r,c,I,J,ec=0,c2);
 ar121_assert(#U==17&&#S==6,"global generator counts");
 for(i=1,#U,listput(L,U[i]));
 classes=vector(6,i,bnfisprincipal(B,S[i],0));
 even=select(i->h[i]%2==0,vector(k,i,i));ec=#even;
 for(i=1,#even,
   z=even[i];listput(L,ar121_principal(B,idealpow(B,G[z],h[z])));
 );
 for(mask=1,63,
   z=vectorv(k,j,sum(i=1,6,if(bittest(mask,i-1),classes[i][j],0)));
   if(sum(i=1,#even,z[even[i]]%2),next);
   r=mask;
   for(i=1,6,if(bittest(r,i-1),if(parityBasis[i],r=bitxor(r,parityBasis[i]),parityBasis[i]=r;listput(chosen,mask);break)));
 );
 parityRank=#chosen;c2=ec+parityRank-6;
 ar121_assert(c2>=0,"S-class dimension");
 for(i=1,#chosen,
   r=chosen[i];z=vectorv(k,j,sum(l=1,6,if(bittest(r,l-1),classes[l][j],0)));
   c=vector(k,j,if(h[j]%2,(-z[j]*((h[j]+1)/2))%h[j],(-z[j]/2)%(h[j]/2)));
   I=idealhnf(B,1);
   for(j=1,k,if(c[j],I=idealmul(B,I,idealpow(B,G[j],c[j]))));
   J=idealpow(B,I,2);
   for(j=1,6,if(bittest(r,j-1),J=idealmul(B,J,S[j])));
   listput(L,ar121_principal(B,J));
 );
 ar121_assert(#L==23+c2,"virtual basis dimension");
 print("AR121_ORDINARY_CLASS_CYCLIC ",h);
 print("AR121_S_CLASS_2_RANK_PROVISIONAL ",c2);
 print("AR121_VIRTUAL_DIMENSION ",#L);
 A=Mat(vector(#L,i,ar121_factcol(B.nf,C,L[i])));
 print("AR121_GLOBAL_MATRIX_PROVISIONAL ",A);
 print("AR121_GLOBAL_RANK_PROVISIONAL ",ar121_rank(A));
 print("AR121_SELMER_DIMENSION_PROVISIONAL ",#L-ar121_rank(A));
 ar121_assert(#L-ar121_rank(A)>=1,"known nonzero P");
 [c2,A,Vec(L)]
};
ar121_run(full=0)={
 my(R=polredbest(P33),N=nfinit(R),C=ar121_context(N),B,data,dim);
 ar121_selftest(N,C);
 if(!full,return());
 B=bnfinit(R,1);C=ar121_context(B.nf);ar121_selftest(B.nf,C);
 data=ar121_globals(B,C);dim=matsize(data[2])[2]-ar121_rank(data[2]);
 writebin("ar121-provisional.gpbin",[B,data]);
 ar121_assert(bnfcertify(B)==1,"BNF not certified");
 print("AR121_CLASS_CERTIFIED 1");
 print("AR121_SELMER_DIMENSION_CERTIFIED ",dim);
 print("AR121_COMPLETE");
};
