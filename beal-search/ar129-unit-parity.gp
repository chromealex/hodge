\\ Load ar121-localization.gp before this replay.
ar129_parity(nf,F,S)={
 my(v=vectorv(#S));
 for(i=1,matsize(F)[1],if(F[i,2]%2,
   for(j=1,#S,v[j]+=nfeltval(nf,F[i,1],S[j]))
 ));
 v%2
};
ar129_replay(path)={
 my(D=read(path),nf=D[1],V=D[2],T=D[3],C,S,A,Q);
 ar121_assert(nf.disc==D33&&#V==23&&matsize(T)==[32,23],"artifact shape");
 ar121_assert(ar121_rank(T)==22&&ar121_rank(T[,1..17])==17,"unit block rank");
 C=ar121_context(nf);S=concat(C[7],C[9]);
 A=Mat(vector(#V,i,ar129_parity(nf,V[i],S)));
 ar121_assert(ar121_rank(A[,1..17])==0,"unit valuations");
 Q=ar121_rank(A);
 print("AR129_UNIT_BLOCK_RANK 17");
 print("AR129_UNIT_INDEX_ODD");
 print("AR129_S_PARITY_MATRIX ",A);
 print("AR129_S_PARITY_RANK ",Q);
 if(Q==6,print("AR129_S_SPAN_ZERO"));
 print("AR129_REPLAY_COMPLETE");
};
