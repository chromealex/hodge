import cypari2,random
pari=cypari2.Pari(); pari.allocatemem(10**9)
bad=0
for t in range(300):
    k=random.randint(0,12); n=3*k+2; x=random.randrange(-10**5,10**5)|1
    c=2**n-x**3
    E=pari.ellinit([0,0,0,-12*2**k*x,4*(2**n+x**3)])
    N=int(pari.ellglobalred(E)[0])
    rad=1
    for p in pari.factor(abs(c))[0]:
        p=int(p)
        if p>3: rad*=p
    exp=(2**(2 if x%4==1 else 4) if k>0 else 8)*27*rad
    if N!=exp: bad+=1; print(k,x,N,exp)
    # torsion
print('bad',bad)
E=pari.ellinit([0,0,0,-12*8*5,4*(2**11+125)]); print(pari.elltors(E), pari.ellisogeny if 0 else '')
