import cypari2
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
mf=pari.mfinit([216,2],0)
fs=[pari.mfcoefs(F,40) for F in pari.mfeigenbasis(mf)]
for i,f in enumerate(fs): print('f',i,[int(f[p]) for p in [5,7,11,13,17,19,23,29,31,37]])
for x in [1,-1,3,-3,5,-5,7,9,-7]:
    E=pari.ellinit([0,0,0,-12*x,4*(4+x**3)]); g=pari.ellglobalred(E)
    print(x,4-x**3,g[0],[int(pari.ellap(E,p)) for p in [5,7,11,13,17,19,23,29,31,37]])
