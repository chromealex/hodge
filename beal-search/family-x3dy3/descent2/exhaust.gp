\\ Exhaustive local profile sets at p=2 and p=3 (after param.gp + profiles.gp).
\\ Generic per-place 11th root using p-adic idempotents.
NP = 60;
padpol(w,p,N) = { my(v=Vecrev(lift(w),3)); Mod(sum(i=1,3,(v[i]+O(p^N))*y^(i-1)), y^3-DD) };
\\ idempotents of Q_p[y]/(y^3-DD) for p=2 (linear x quadratic); p=3 single place
idem2(N) = { my(r=polrootspadic(x^3-DD,2,N)[1], g=y^2+r*y+r^2, el=Mod(g/subst(g,y,r),y^3-DD)); [el, 1-el] };
trunc_el(z) = Mod(apply(c->if(type(c)=="t_PADIC",truncate(c),c), lift(z)), y^3-DD);
\\ 11th root of a padic element z of Q_p[y] that is a unit at all places over p (p != 11)
root11p(z,p,N) = { my(ex=if(p==2, 3*2^(N+2), 2*p^(3*N+2)), m=lift(Mod(11,ex)^(-1))); z^m };
\\ profile of point with parameter value given as padic w-element at place list for p
\\ w: global or padic element of E; we compute per place component: U_v = p^k * root(unit)
profw(w,p) = { my(N=NP, W=padpol(w,p,N+40), res=[], I, comps);
  if(p==2, I=idem2(N+40), I=[Mod(1,y^3-DD)]);
  \\ order of places in PL over p must match idempotent order: identify by residue degree
  for(i=1,#PL, if(PL[i][1].p==p,
     my(f=PL[i][1].f, e=if(p==2, if(f==1,I[1],I[2]), I[1]), other=1-e, val, comp, Uv, xx);
     \\ valuation of w at this place: via norm of component
     val = valuation(norm(lift(trunc_el(W*e+other))), p) / f;   \\ v_p in that component (unramified: uniformizer p) ; for p=3 ramified handled below
     if(p==3, val = valuation(norm(lift(trunc_el(W))),3)/1; \\ v_pi(w)=v_3(N(w)) for totally ramified
        if(val%11, return(0)); comp = W/Mod(y,y^3-DD)^val; Uv = trunc_el(root11p(comp,3,N)) * Mod(y,y^3-DD)^(val/11),
        if(val%11, return(0)); comp = W*e/p^val + other; Uv = trunc_el(root11p(comp,p,N)) * p^(val/11));
     xx = toL(lift(aa*Uv)) - TH;
     res = concat(res,[locvec(xx,PL[i])])));
  res };
wpad(t,p,N) = { kap*(t^3+DD)/(Mod(t+y,y^3-DD))^3 };
