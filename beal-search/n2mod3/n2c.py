import cypari2, collections
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
c=collections.Counter()
for x in range(-3**6*2+1,3**6*2,2):
    a4=-12*x; a6=4*(4+x**3)
    if (4-x**3)%9==0: continue
    E=pari.ellinit([0,0,0,a4,a6]); T=pari.ellinit([0,0,0,9*a4,-27*a6])
    m=pari.ellinit(pari.ellminimalmodel(E))
    c[(x%3, (4-x**3)%9==0 or (4-x**3)%3==0, int(pari.elllocalred(E,3)[0]), int(pari.elllocalred(T,3)[0]), int(pari.valuation(m[11],3)))]+=1
for k,v in sorted(c.items()): print(k,v)
