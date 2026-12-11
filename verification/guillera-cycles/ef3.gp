H=hgminit([1/2,1/3,2/3,1/6,5/6],[0,0,0,0,0]);
tst(t,name)={my(s="");print(name);forprime(p=7,200, if(p==43||p==193||p==129,next); my(P=hgmeulerfactor(H,t,p)); if(poldegree(P)<5,next); my(a=valuation(P,1-p^2*x),b=valuation(P,1+p^2*x)); s=concat(s,Str(" ",p,":",a,"/",b,"(193:",kronecker(193,p),",645:",kronecker(645,p),",129:",kronecker(129,p),",5:",kronecker(5,p),")"))); print(s)};
tst((5/3)^6,"5/3"); tst(-(4/3)^6,"G1 t=-(4/3)^6"); tst(-80^3,"G2 t=-80^3");
