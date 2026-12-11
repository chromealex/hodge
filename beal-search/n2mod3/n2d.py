import cypari2
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
K=pari.nfinit('t^4-3'); P=pari.idealprimedec(K,3)[0]
K12=pari.nfinit('t^12-3'); P12=pari.idealprimedec(K12,3)[0]
for x in [1,4,-2,7,0,3,-1,5,2,11,-3,9,13,-7,6,8]:
    a4=-12*x; a6=4*(4+x**3)
    E=pari.ellinit([0,0,0,a4,a6],K); r=pari.elllocalred(E,P)
    print(x, x%3, 'over Q3(3^1/4): kodaira',r[1],'cond exp',r[0])
