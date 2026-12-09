default(parisize, 400000000);
H=hgminit([2,3,6],[1,1,1,1,1]);
z=15625/729;
chk(p)={my(P=hgmeulerfactor(H,z,p),C=Pol(Vecrev(P)));print(p," p%6=",p%6," (19/p)=",kronecker(19,p),"  ",factor(C),"  C(p^2)=",subst(C,x,p^2)," C(-p^2)=",subst(C,x,-p^2));}
forprime(p=7,90,if((729%p)&&(15625%p)&&((15625-729)%p),chk(p)));
quit
