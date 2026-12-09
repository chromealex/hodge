H=hgminit([2,3,6],[1,1,1,1,1]);
inv66=lift(Mod(6,13)^-6);
for(l=1,11, z=lift(Mod(l,13)*inv66); if(z==0||z==1,next); P=hgmeulerfactor(H,z+13*100,13); print("lambda=",l," z=",z," PARI trace=",-polcoef(P,1)));
quit
