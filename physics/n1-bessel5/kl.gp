mf=mfinit([60,3,-15],0); f=mfeigenbasis(mf)[1]; C=mfcoefs(f,120); E=mfembed(f,C); e=E[2];
Kl(p,a)=sum(x=1,p-1, exp(2*Pi*I*(x+a*lift(Mod(x,p)^-1))/p));
{forprime(p=7,61, if(60%p==0,next);
  K=vector(p-1,a,real(Kl(p,a)));
  m=round(sum(a=1,p-1,kronecker(a,p)*(K[a]^5-4*p*K[a]^3+3*p^2*K[a])));
  ap2=round(real(e[p+1]^2));
  print(p," m5=",m," LTY=",-kronecker(-1,p)*ap2*p+kronecker(15,p)*p^3));}
quit
