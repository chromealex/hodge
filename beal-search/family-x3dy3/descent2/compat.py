import sys,cypari2,itertools,random
pari=cypari2.Pari(); pari.allocatemem(8*10**9)
D,EPS,K,R3=sys.argv[1:5]; t0=sys.argv[5]; res11=[int(x) for x in sys.argv[6].split(',')]
pari('DD=%s; EPS=%s; KEXP=%s; R3=%s;'%(D,EPS,K,R3))
for f in ("param.gp","profiles.gp","exhaust.gp"): pari('read("%s")'%f)
prof=pari('(t,p)->profw(wt(t),p)')
S={2:set(),3:set()}
M3=3**5
for a in range(M3): S[3].add(str(prof(pari(a if a else 3**20),3)))
for b in range(3,M3,3): S[3].add(str(prof(pari('1/%d'%b),3)))
M2=2**7
for a in range(2,M2+2,2): S[2].add(str(prof(pari(a),2)))
for b in range(2,M2+2,2): S[2].add(str(prof(pari('1/%d'%b),2)))
r=int(pari('truncate(polrootspadic(x^3-%s,2,90)[1])'%D))
for k in (1,2,3):
    for u in range(1,32,2): S[2].add(str(prof(pari((-r+2**(11*k)*u)%(2**90)),2)))
S[2].discard('0'); S[3].discard('0')
rnd=random.Random(5); S11={}
for rr in res11:
    S11[rr]=set()
    for i in range(200):
        a=rr+121*rnd.randrange(-10**6,10**6); b=1+121*rnd.randrange(0,10**5)
        S11[rr].add(str(pari('prof11')(pari('%d/%d'%(a,b)))))
print("sizes",len(S[2]),len(S[3]),{k:len(v) for k,v in S11.items()})
sel=pari('vector(#K,k,my(kv=prod(j=1,#gens, gens[j]^lift(K[j,k]))); vector(#PL,i,locvec(kv,PL[i])))')
places=[int(x) for x in pari('vector(#PL,i,PL[i][1].p)')]
vecs=[[[int(c)%2 for c in v] for v in s] for s in sel]
def comb(cs): return [[sum(c*vecs[k][i][j] for k,c in enumerate(cs))%2 for j in range(len(vecs[0][i]))] for i in range(len(places))]
def grp(pr,p): return str([pr[i] for i in range(len(places)) if places[i]==p]).replace(' ','')
norm=lambda s:{x.replace(' ','') for x in s}
P2,P3=norm(S[2]),norm(S[3])
for rr in res11:
    P11=norm(S11[rr]); ok=[]
    for cs in itertools.product([0,1],repeat=len(vecs)):
        pr=comb(cs)
        if grp(pr,2) in P2 and grp(pr,3) in P3 and grp(pr,11) in P11: ok.append((cs,[grp(pr,p) for p in (2,3,11)]))
    print("residue",rr,"compatible Selmer elements:",ok)
