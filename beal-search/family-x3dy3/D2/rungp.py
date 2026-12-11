import sys,cypari2
pari=cypari2.Pari(); pari.allocatemem(4*10**9); pari.default("parisizemax",8*10**9)
for f in sys.argv[1:]: pari('read("%s")'%f)
