\\ Trace of Frob_(p) (p inert in K=Q(sqrt19)) on U_x over F_{p^2}, descended by chi_beta: returns 2*a_(p)(pi_x (x) chi_beta)?
H6=hgminit([1/6,5/6],[0,0]); H3=hgminit([1/3,2/3],[0,0]);
qchar(a)=if(a==0,0, if(issquare(a),1,-1));
uin(p)={my(g=ffgen([p,2],'g), q=p^2, s=sqrt(19+0*g), x=(28*s-125)/(28*s+125), S=0, el=ffelt_list(g), T6=Map(), T3=Map(), y1,w,y2,a6,a3);
  \\ tables over all v in F_q \ {0,1}
  foreach(el, v, if(v==0||v==1, next); my(iv=1/v, j, tw);
     j=432*iv^2/(iv-1); tw=qchar(iv*(iv-1)*(iv-2)); if(tw==0, a6=oo, a6=ellap(ellinit(ellfromj(j)))*tw); mapput(T6,v,a6);
     j=27*iv*(iv+8)^3/(iv-1)^3; tw=qchar(iv*(iv-1)*(iv+8)*(iv^2-20*iv-8)); if(tw==0, a3=oo, a3=ellap(ellinit(ellfromj(j)))*tw); mapput(T3,v,a3));
  my(bad=0);
  foreach(el, t, if(t==0||t==1,next); y1=t/(t-1); w=x/t; if(w==0||w==1,next); y2=w/(w-1);
     if(y1==0||y1==1||y2==0||y2==1,next);
     a6=mapget(T6,y1); a3=mapget(T3,y2); if(a6==oo||a3==oo, bad++; next); S+=a6*a3);
  [ -S-2*(q+1), qchar(19+4*s), bad];}
ffelt_list(g)={my(p=g.p, L=List()); for(a=0,p-1, for(b=0,p-1, listput(L, a+b*g))); Vec(L);}
