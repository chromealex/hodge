# Label sieve for A^3+B^q=2^r, gcd(r,3q)=1:  theta^s - x = eps^e beta^q (in Q(2^(1/3))), phi^s - y = prod U_i^{a_i} gamma^3 (in Q(2^(1/q)))
import sys, itertools, cypari2
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
q=int(sys.argv[1]); LMAX=int(sys.argv[2]) if len(sys.argv)>2 else 3000
pari('F=bnfinit(x^%d-2,1); FU=apply(u->lift(nfbasistoalg(F,u)), F.fu);'%q)
assert int(pari('#F.cyc'))==0
fu=[pari('FU[%d]'%(i+1)) for i in range(int(pari('#FU')))]
rk=len(fu); print('q',q,'unit rank',rk, 'certify', pari('bnfcertify(F)'))
S=[s for s in range(1,3*q) if s%3 and s%q]
import pickle; alive=pickle.load(open('alive_q%d.pkl'%q,'rb'))
def polval(P,r,l): return int(pari('lift(subst(%s,x,Mod(%d,%d)))'%(P,r,l)))
def dlog(v,l,n):  # v in F_l^*, n | l-1 ; returns k with v^((l-1)/n) = g^... use fixed generator
    g=int(pari('znprimroot(%d)'%l)); h=pow(g,(l-1)//n,l); w=pow(v,(l-1)//n,l)
    for k in range(n):
        if pow(h,k,l)==w: return k
    raise Exception
# modulus 9 / 121-type exact local tests are replaced by prime sieve; add 9 via x condition: theta^s-x must be a 3-adic unit (11th powers in Z[theta]/9 are units or 0)
for s in S:
    pass
for l in pari('primes([5,%d])'%LMAX):
    l=int(l)
    if l==q: continue
    r3=[int(t) for t in pari('polrootsmod(x^3-2,%d)'%l)]
    rq=[int(t) for t in pari('polrootsmod(x^%d-2,%d)'%(q,l))]
    use3 = [r for r in r3] if (l-1)%q==0 else []
    useq = [r for r in rq] if (l-1)%3==0 else []
    if not use3 and not useq: continue
    eps={r:(r-1)%l for r in use3}
    Uv={r:[polval(u,r,l) for u in fu] for r in useq}
    if any(e==0 for e in eps.values()) or any(0 in v for v in Uv.values()): continue
    dE={r:dlog(eps[r],l,q) for r in use3}
    dU={r:[dlog(v,l,3) for v in Uv[r]] for r in useq}
    # table of y^q
    yq={}
    for y in range(l): yq.setdefault(pow(y,q,l),[]).append(y)
    for s in S:
        if not alive[s]: continue
        newalive=set()
        cons=[]
        for x in range(l):
            t=(pow(2,s,l)-pow(x,3,l))%l
            for y in yq.get(t,[]):
                c3=[]
                for r in use3:
                    v=(pow(r,s,l)-x)%l
                    c3.append(None if v==0 else (dE[r], dlog(v,l,q)))
                cq=[]
                for r in useq:
                    v=(pow(r,s,l)-y)%l
                    cq.append(None if v==0 else (dU[r], dlog(v,l,3)))
                cons.append((c3,cq))
        for lab in alive[s]:
            e=lab[0]; a=lab[1:]
            ok=False
            for c3,cq in cons:
                if all(c is None or (c[0]*e-c[1])%q==0 for c in c3) and all(c is None or (sum(u*ai for u,ai in zip(c[0],a))-c[1])%3==0 for c in cq):
                    ok=True; break
            if ok: newalive.add(lab)
        alive[s]=newalive
    tot={s:len(v) for s,v in alive.items() if v}
    print('l=',l,'alive:',tot, flush=True)
    if sum(len(v) for v in alive.values())<=1: break
print('FINAL', {s:sorted(v) for s,v in alive.items() if v})
