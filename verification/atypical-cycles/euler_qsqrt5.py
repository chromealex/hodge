# Euler factors of the sextic HGM at w in Q(sqrt5), via split primes p=+-1 mod 5 and integer reps of 1/w mod p
import cypari2, sys
pari=cypari2.Pari()
H=pari('hgminit([1/2,1/3,2/3,1/6,5/6],[0,0,0,0,0])')
def roots(f,p):
    c=[int(x) for x in pari.Vecrev(f)]; cnt=0
    for s in (1,-1):
        r=s*p*p
        while len(c)>1:
            qq=[c[0]]
            for i in range(1,len(c)-1): qq.append(c[i]+r*qq[-1])
            if c[-1]+r*qq[-1]==0: c=qq; cnt+=1
            else: break
    return cnt
a,b=[int(x) for x in sys.argv[1:3]]   # w = a + b*sqrt5
res=[]
for p in pari('primes([7,400])'):
    p=int(p)
    if p%5 not in (1,4): continue
    s=int(pari('sqrt(Mod(5,%d))'%p).lift())
    for sg in (1,-1):
        w=(a+b*sg*s)%p
        if w in (0,1): continue
        t=pow(w,-1,p)
        if t in (0,1): continue
        f=pari('hgmeulerfactor(%s,%d,%d)'%(H,t,p))
        res.append((p,sg,roots(f,p)))
print(sys.argv[1:3],' '.join('%d%s:%d'%(p,'+' if s>0 else '-',r) for p,s,r in res),' #>=3:',sum(1 for x in res if x[2]>=3),'/',len(res))
