"""Check hypotheses of FF-003 for E_{c,w} at a list of primes and print fibre data
of E0 and E1 = twist; verifies chi(E0)=chi(E1)=2, hence chi(E/F_p(t)) = 3."""
import sys
from lfun import bad_places, pari
c=sys.argv[1]; w=sys.argv[2]; primes=[int(x) for x in sys.argv[3].split(',')]
A=f"(s*({w})^2-1-({c})^2)"; B=f"({c})^2"
for p in primes:
    m=pari(f'Mod(1,{p})'); s=pari('s')
    cp=pari(c)*m; wp=pari(w)*m
    D0=pari(f"4*({A})^3+27*({B})^2")*m
    C={'deg c=3':pari.poldegree(cp)==3,
       'gcd(c,sw^2-1)=1':pari.poldegree(pari.gcd(cp,s*wp**2-1))==0,
       'gcd(w,c^2-2)=1':pari.poldegree(pari.gcd(wp,cp**2-2))==0,
       'v_s(Delta0)<12':int(pari.valuation(D0,s))<12}
    euler={}
    for name,(a,b) in {'E0':(A,B),'E1':(f"s^2*{A}",f"s^3*{B}")}.items():
        bad,_,_=bad_places(a,b,p,2)
        e=0
        for pi,d,k,f in bad:
            tab={'II':2,'III':3,'IV':4,'I0*':6,'IV*':8,'III*':9,'II*':10}
            ee=tab[k] if k in tab else (int(k[1:-1])+6 if k.endswith('*') else int(k[1:]))
            e+=d*ee
        euler[name]=e
    print(p, 'hyp ok' if all(C.values()) else {k:v for k,v in C.items() if not v}, 'e(E0),e(E1)=',euler['E0'],euler['E1'], '=> e(S)=',euler['E0']+euler['E1']-12)
