\\ Certificates: no algebraic class in the invariant rank-5 block of the sextic
\\ Dwork pencil X_t : sum x_i^6 - 6 t prod x_i = 0, z = t^6, for all rational z
\\ of height <= N.  Run:  gp -q -s 2G invariant_certificates.gp   (N=1500: ~8 min)
\\ PARI's hypergeometric motive H(alpha=(1/6,...,5/6), beta=(0^5)) at parameter z
\\ is the invariant block up to a quadratic twist; the invariant used below is
\\ twist-independent. Cross-check vs docs/handoff-stage34.md: classes 166,193 (z=125/27,
\\ p=13,31) and 193,282 (z=1331/8, p=31,43) are reproduced.
default(parisize, 2000000000);
H=hgminit([2,3,6],[1,1,1,1,1]);
\\ square class of C(p^2)C(-p^2), C = char poly of Frob on V with the unique
\\ simple +-p^2 root removed; 0 if no information at p
cls(z,p)={my(P=hgmeulerfactor(H,z,p),C,k=0,c);
 if(poldegree(P)<5,return(0));
 C=Pol(Vecrev(P));
 while(subst(C,x,p^2)==0, C=C\(x-p^2); k++); while(subst(C,x,-p^2)==0, C=C\(x+p^2); k++);
 if(k!=1,return(0));
 \\ the other four normalized eigenvalues must not be roots of unity
 my(N=subst(C,x,p^2*x)/p^8);
 foreach([1,2,3,4,5,6,8,10,12],n, if(poldegree(gcd(N,polcyclo(n)))>0, return(0)));
 c=subst(C,x,p^2)*subst(C,x,-p^2); if(c==0,0,core(c))};
good(z,p)=(denominator(z)%p)&&(numerator(z)%p)&&(numerator(z-1)%p);
\\ only p = 1 mod 6: there G is rational over F_p (docs/invariant-block.md), so the
\\ comparison with the geometric invariant block needs no extra care at p = 5 mod 6
PL=select(p->p%6==1,primes([7,5000]));
certificate(z)={my(c0=0,p0=0,c);
 foreach(PL,p, if(!good(z,p),next); c=cls(z,p); if(c==0,next);
   if(c0==0, c0=c; p0=p, if(c!=c0, return([p0,p,c0,c]))));
 0};
run(N)={my(cnt=0,maxp=0,fail=0,r);
 for(b=1,N,for(a=-N,N, if(a==0||gcd(a,b)!=1||a==b,next); cnt++; r=certificate(a/b);
   if(r==0, fail++; print("NO CERTIFICATE: z=",a/b), maxp=max(maxp,r[2]))));
 print("height<=",N,": ",cnt," values of z, failures ",fail,", largest second prime ",maxp)};
print("check stage 34: ",[cls(125/27,13),cls(125/27,31),cls(1331/8,31),cls(1331/8,43)]," expect [166,193,193,282]");
foreach([125/27,1331/8,15625,-1/8,64],z,print("z=",z,"  certificate [p,q,class_p,class_q] = ",certificate(z)));
run(300); run(1500);
quit
