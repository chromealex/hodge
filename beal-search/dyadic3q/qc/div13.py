import cypari2, itertools, sys
g=cypari2.Pari(); q=int(sys.argv[1]); B=int(sys.argv[2]); D=int(sys.argv[3])
seen=0
for co in itertools.product(range(-B,B+1),repeat=D+1):
    if co[0]==0: continue
    h=g.Pol(list(co),'y')
    F=h**3+g('y')**q-2
    fa=g.factor(F)[0]
    degs=sorted(int(g.poldegree(f)) for f in fa)
    fs=[f for f in fa if str(f)!="y - 1"]
    if len(fs)>1:
        print(co,degs,[str(f) for f in fa],flush=True); seen+=1
print('done',q,B,D,seen)
