import cypari2, collections
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
DS=[-1,2,-2,3,-3,6,-6]
def sig(a4,a6):
    out=[]
    for p in (2,3):
        out.append(tuple(int(pari.elllocalred(pari.ellinit([0,0,0,a4*d*d,a6*d**3]),p)[0]) for d in DS))
    return tuple(out)
surv={1:(-768,10240),6:(6,2),7:(-864,-10368),8:(0,-864),10:(-1080,-13662),14:(54,-54),15:(-486,4374),19:(-432,-4320)}
fs={i:sig(*c) for i,c in surv.items()}
for i in fs: print('form',i,surv[i],fs[i])
cls=collections.defaultdict(set)
for j in range(0,14):
    for x in range(-1023,1024,2):
        if (2*2**(3*j)-x**3)%3==0: continue   # 3 | y impossible (v3=1)
        w=2**j; s=sig(-6*w*x,2*(2*w**3+x**3))
        cls[('j=0' if j==0 else 'j=1' if j==1 else 'j>=2', x%8)].add(s)
for k in sorted(cls):
    m=[i for i in fs if fs[i] in cls[k]]
    print(k, len(cls[k]),'sigs; matching forms:',m)
