import sys,cypari2,random
pari=cypari2.Pari(); pari.allocatemem(6*10**9)
D,EPS,K,R3=sys.argv[1:5]; t0=sys.argv[5]; res11=[int(x) for x in sys.argv[6].split(',')]
pari('DD=%s; EPS=%s; KEXP=%s; R3=%s;'%(D,EPS,K,R3))
pari('read("param.gp")'); pari('read("profiles.gp")')
print("P 11-profile via root:", pari('prof11(%s)'%t0), " direct:", pari('my(r=[]);for(i=1,#PL,if(PL[i][1].p==11,r=concat(r,[locvec(zP,PL[i])])));r'))
rnd=random.Random(1)
S={2:set(),3:set(),11:{r:set() for r in res11}}
skipped={2:0,3:0,11:0}
for it in range(int(sys.argv[7])):
    for p in (2,3):
        a=rnd.randrange(-10**6,10**6); b=rnd.randrange(1,10**6)
        a*=p**rnd.choice([0,0,0,1,2,3,4]); b*=p**rnd.choice([0,0,0,1,2,3,4])
        if a==0: continue
        t=pari('%d/%d'%(a,b))
        pr=pari('(t,p)->prof_p(t,p)')(t,p)
        if pr.type()=="t_INT": skipped[p]+=1; continue
        S[p].add(str(pr))
    for r in res11:
        a=r+121*rnd.randrange(-10**5,10**5); b=1+121*rnd.randrange(0,10**4)
        t=pari('%d/%d'%(a,b))
        pr=pari('prof11')(t)
        if pr.type()=="t_INT": skipped[11]+=1; continue
        S[11][r].add(str(pr))
print("skipped",skipped)
for p in (2,3): print("p=%d #profiles=%d"%(p,len(S[p]))); [print("  ",x) for x in sorted(S[p])]
for r in res11: print("t≡%d mod 121: 11-profiles"%r, sorted(S[11][r]))
# Selmer elements (kernel K) local vectors
sel=pari('vector(#K,k,my(kv=prod(j=1,#gens, gens[j]^lift(K[j,k]))); [vector(#PL,i,locvec(kv,PL[i])), vector(#PL,i,PL[i][1].p)])')
import itertools,json
places=[int(x) for x in sel[0][1]]
vecs=[[ [int(c)%2 for c in v] for v in s[0]] for s in sel]
def comb(coeffs):
    out=[]
    for i in range(len(places)):
        out.append([sum(c*vecs[k][i][j] for k,c in enumerate(coeffs))%2 for j in range(len(vecs[0][i]))])
    return out
def grp(prof,p): return str([prof[i] for i in range(len(places)) if places[i]==p]).replace(' ','')
P2={x.replace(' ','') for x in S[2]}; P3={x.replace(' ','') for x in S[3]}
for r in res11:
    P11={x.replace(' ','') for x in S[11][r]}
    ok=[]
    for coeffs in itertools.product([0,1],repeat=len(vecs)):
        pr=comb(coeffs)
        if grp(pr,2) in P2 and grp(pr,3) in P3 and grp(pr,11) in P11: ok.append(coeffs)
    print("residue",r,": Selmer elements compatible with some rational-t profile at 2,3,11:",ok)
