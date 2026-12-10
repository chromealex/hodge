\\ AR101: exact newform-orbit sieve. Input: level N and AR81 trace sets.
ar101run(N,qs,sets4,sets10)={
 my(mf,fs,ds,M,co,pol,nf,pr,alive,n,d,S,a,v,matches,counts=matrix(2,2),rc=0,nrc=0,total=0,remain=List());
 mf=mfinit([N,2],0);
 n=mfdim(mf); if(n!=if(N==1350,26,152),error("Wrong newspace dimension"));
 print("AR101_DIM ",[N,n]);
 fs=mfeigenbasis(mf);ds=mffields(mf);
 if(#fs!=#ds,error("Orbit mismatch"));
 M=mfcoefs(mf,vecmax(qs));
 print("AR104_NONRATIONAL_ONLY");
 for(i=1,#fs,
   pol=fs[i].mod;d=poldegree(pol);
   if(d<1 || d!=poldegree(ds[i]),error("Field degree mismatch"));
   total+=d;if(d==1,rc++,nrc++);
   if(d==1,next);
   co=M*mftobasis(mf,fs[i]);
   if(co[2]!=1,error("Not normalized"));
   print("AR101_ORBIT ",[N,i,d,pol]);
   for(k=1,2,
     S=if(k==1,sets4,sets10);
     alive=1; v=vector(#qs);
     for(j=1,#qs,
       a=co[qs[j]+1];
       v[j]=prod(h=1,#S[j],a-S[j][h]);
       my(nm=if(type(v[j])=="t_POLMOD",norm(v[j]),v[j]^d));
       if(denominator(nm)!=1,error("Nonintegral norm"));
       if(nm%11!=0,alive=0;print("AR101_EXCLUDE_NORM ",[N,i,d,if(k==1,4,10),qs[j],nm%11]);break);
     );
     if(alive,
       if(d==1,matches=1,
         nf=nfinit(pol);pr=idealprimedec(nf,11);
         matches=0;
         for(h=1,#pr,
           if(sum(j=1,#qs,if(v[j]==0,0,idealval(nf,v[j],pr[h])<=0))==0,matches++);
         );
       );
       if(matches,
         counts[k,if(d==1,1,2)]++;
         listput(remain,[i,d,if(k==1,4,10),matches]);
         print("AR101_SURVIVOR ",[N,i,d,if(k==1,4,10),matches]),
         print("AR101_EXCLUDE_JOINT ",[N,i,d,if(k==1,4,10)])
       )
     )
   )
 );
 if(total!=n || rc!=if(N==1350,22,100),error("Incomplete orbit coverage"));
 print("AR101_COMPLETE ",[N,n,rc,nrc,counts,Vec(remain)]);
};
