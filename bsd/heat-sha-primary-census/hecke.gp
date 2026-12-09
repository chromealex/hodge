\\ psi((alpha)) = eps(alpha)*alpha, eps = u(alpha)*(34/N alpha), u: unit making alpha primary (=1 mod 2+2i)
prim(a)=my(u=1); for(k=0,3, my(b=a*I^k); my(x=real(b),y=imag(b)); if(x%2==1 && y%2==0 && (x+y)%4==1, return(I^k))); 0;
\\ coefficient a_n of L(psi,s): sum over ideals of norm n coprime to 2*17*(q) of psi
psival(a)=my(u=prim(a)); if(u==0,0, u*kronecker(34,norm(a))*a);
an_psi(n)=my(s=0); for(x=-sqrtint(n),sqrtint(n), my(y2=n-x^2); if(issquare(y2,&y), foreach(if(y,[y,-y],[0]),yy, my(a=x+yy*I); if(gcd(norm(a),2*17)==1, s+=psival(a))))); s/4;

