import sys, cypari2
pari=cypari2.Pari(); pari.allocatemem(4*10**9)
pari('read("trV.gp")')
p=int(sys.argv[1]); f=int(sys.argv[2])
print(p,f,pari(f'trV({p},{f})'))
