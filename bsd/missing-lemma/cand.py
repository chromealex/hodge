import cypari2; pari=cypari2.Pari(); pari.allocatemem(10**9)
C={'389a1':'[0,1,1,-2,0]','433a1':'[1,0,0,0,1]','446d1':'[1,-1,0,-4,4]','5077a1':'[0,0,1,-7,6]','E34':'[0,0,0,-1156,0]',
 'c571':'[0,1,1,-29,57]','c563':'[0,0,1,-15,22]','c643':'[0,1,1,-14,-29]','c709':'[0,1,1,-2,0]'}
for k,a in C.items():
    E=pari(f'ellinit({a})')
    g=pari.ellglobalred(E)
    print(k,a,'N',g[0],'rank',pari.ellanalyticrank(E)[0],'Tam',g[2],'tors',pari.elltors(E)[0], 'bsd', pari(f'ellbsd(ellinit({a}))'))
