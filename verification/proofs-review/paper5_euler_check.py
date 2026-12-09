import cypari2; pari=cypari2.Pari(); pari.allocatemem(2*10**9)
for z in ["(5/3)^6"]:  # paper normalisation z=psi^6
  print(z, pari('''H=hgminit([2,3,6],[1,1,1,1,1]); z=%s; cnt=0;tot=0;bad=0;
forprime(p=11,200, if(p==19||valuation(z,p)!=0||valuation(z-1,p)!=0,next); P=hgmeulerfactor(H,z,p); tot++;
 m=0; f=P; while(subst(f,'x,1/p^2)==0, f=f/(1-p^2*'x); m++); while(subst(f,'x,-1/p^2)==0, f=f/(1+p^2*'x); m++);
 k=kronecker(76,p); if(m>=3,cnt++); if((k==-1&&m<3)||(k==1&&(m!=1||!polisirreducible(f))),bad++));
[cnt,tot,bad]'''%z))
