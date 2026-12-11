import sys,cypari2
pari=cypari2.Pari(); pari.allocatemem(8*10**9)
D,EPS,K,R3=sys.argv[1:5]; t0=sys.argv[5]
pari('DD=%s; EPS=%s; KEXP=%s; R3=%s;'%(D,EPS,K,R3))
for f in ("param.gp","profiles.gp","exhaust.gp"): pari('read("%s")'%f)
prof=pari('(t,p)->profw(wt(t),p)')
print("P via profw p=2:",prof(pari(t0),2)," p=3:",prof(pari(t0),3))
out={}
def add(p,key,pr):
    if pr.type()=="t_INT": return
    out.setdefault(p,{}).setdefault(str(pr),[]).append(key)
# p=3: t mod 3^7 integral, and t=1/s with s in 3Z mod 3^7; stability: also t+3^7*5
M3=3**6
for a in range(M3):
    for tt in (a, a+M3*5):
        add(3,('t',a),prof(pari(tt) if tt else pari(3**20),3))
for b in range(0,M3,3):
    s=b if b else 3**20
    add(3,('s',b),prof(pari('1/%d'%s) if s else 0,3))
    add(3,('s2',b),prof(pari('1/%d'%(s+M3*7)),3))
# p=2: even t mod 2^8, s=1/t even mod 2^8, odd t near -r: t = -r + 2^(11k) u
M2=2**8
for a in range(0,M2,2):
    for tt in (a if a else 2**30, a+M2*3):
        add(2,('t',a),prof(pari(tt),2))
for b in range(0,M2,2):
    for ss in (b if b else 2**30, b+M2*5):
        add(2,('s',b),prof(pari('1/%d'%ss),2))
r=pari('truncate(polrootspadic(x^3-%s,2,80)[1])'%D)
for k in (1,2):
    for u in range(1,64,2):
        tt=(-int(r)+2**(11*k)*u)%(2**80)
        add(2,('odd',k,u),prof(pari(tt),2))
for p in out:
    print("p=%d: %d distinct profiles"%(p,len(out[p])))
    for pr,keys in out[p].items(): print("   ",pr," <- e.g.",keys[:3], "count",len(keys))
