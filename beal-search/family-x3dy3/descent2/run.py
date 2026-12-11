import sys,cypari2
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
D,EPS,K,R3=sys.argv[1:5]
pari('DD=%s; EPS=%s; KEXP=%s; R3=%s;'%(D,EPS,K,R3))
pari('read("param.gp")')
