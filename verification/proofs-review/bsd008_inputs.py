import cypari2; pari=cypari2.Pari(); pari.allocatemem(10**9)
for n in [34,3774]:
    E=pari.ellinit([0,0,0,-n*n,0])
    print(n,'ellrank',pari.ellrank(E)[:2],'analytic rank',pari.ellanalyticrank(E)[0], 'cond',pari.ellglobalred(E)[0])
E=pari.ellinit([0,0,0,-1156,0])
print('a5',pari.ellap(E,5),'#E(F5)',6-pari.ellap(E,5),'kronecker(-111,5)',pari.kronecker(-111,5))
