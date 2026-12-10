import cypari2
g=cypari2.Pari(); g.allocatemem(2*10**9, 4*10**9); g.set_real_precision(80)
g('K=nfinit(y^2+1)')
g('f=x^8-4624*(1+y)*x^6+(8018016-5345344*y)*x^4+6179217664*(-1+y)*x^2+105046700288+420186801152*y')
g('Mpol=polredbest(rnfequation(K,f))')
print("Mpol",g('Mpol'))
g('BM=bnfinit(Mpol,1)')
print("disc",g('factor(BM.disc)'),"cyc",g('BM.cyc'),"reg",g('BM.reg'),"w",g('BM.tu[1]'))
print("bnfcertify",g('bnfcertify(BM)'))
