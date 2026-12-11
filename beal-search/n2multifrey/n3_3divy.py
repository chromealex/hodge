"""n=3, 3 | y (x = 2 mod 3): conductor exponents at 2,3 of both Frey curves when v3(8-x^3) is large (>= 13)."""
import cypari2; pari = cypari2.Pari()
def v(N,p):
    e=0
    while N%p==0: N//=p; e+=1
    return e
res=set()
M=3**14
for x0 in range(2, 3**7, 3):
    if (8-x0**3) % 3**7: continue
    x = x0
    # Hensel-lift to 8 - x^3 = 0 mod 3^14 (x^3 = 8 has root x=2; lift along x = 2 + 3^k t)
    break
for x in [2 + 3**k*t for k in (5,7,9,12) for t in (1,-1,5,-7,11)]:
    if x % 2 == 0: x += 3**14
    if x**3 == 8: continue
    N1 = int(pari.ellglobalred(pari.ellinit([0,0,0,-6*x,-x**3-8]))[0]); N2 = int(pari.ellglobalred(pari.ellinit([3*x,0,8,0,0]))[0])
    res.add((v(8-x**3,3), x%4, v(N1,2), v(N1,3), v(N2,2), v(N2,3)))
for r in sorted(res): print("v3(y^q)=%d x mod4=%d  curve1 (v2,v3)=(%d,%d)  curve2 (v2,v3)=(%d,%d)" % r)
