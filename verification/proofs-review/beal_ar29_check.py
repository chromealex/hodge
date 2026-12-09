# Beal AR29: for X+Y=2^r (odd coprime X,Y>1), the prime form over 2 of disc -XY has order 2(r-2)
import cypari2; pari=cypari2.Pari()
from math import gcd
bad=cnt=0
for r in range(3,13):
    for X in range(3,2**(r-1),2):
        Y=2**r-X
        if gcd(X,Y)>1: continue
        D=-X*Y; f=pari.qfbprimeform(D,2); one=pari.qfbpow(f,0)
        g=pari.qfbred(f); o=1
        while g!=one: g=pari.qfbred(pari.qfbcomp(g,f)); o+=1
        cnt+=1
        if o!=2*(r-2): bad+=1; print(X,Y,r,o)
print('cases',cnt,'bad',bad)
