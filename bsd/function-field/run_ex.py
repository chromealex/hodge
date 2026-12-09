from lfun import *
import sys, time
p=int(sys.argv[1]); c=sys.argv[2]; w=sys.argv[3]
A=f"(s*({w})^2-1-({c})^2)"; B=f"({c})^2"
for (a,b,name) in [(f"s^2*{A}",f"s^3*{B}",'E0^(s)'),(A,B,'E0')]:
    t=time.time()
    res,bad,N=Lpoly(a,b,p,2)
    for e,L in res.items():
        r=ord_at(L,p)
        print(name,'p=',p,'eps',e,'deg',N,'ord at 1/q =',r, flush=True)
        print('  L =',L, flush=True)
        # factor in u = qT
        print('  factor(L(u/q)) =', pari.factor(pari.substpol(pari.subst(L,'T',pari('u')/p),'u','u')), flush=True)
    print('  time',round(time.time()-t,1),flush=True)
