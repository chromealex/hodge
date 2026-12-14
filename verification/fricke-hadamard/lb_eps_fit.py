import cypari2,pickle,itertools,math; pari=cypari2.Pari(); pari.allocatemem(2*10**9)
pari('K=bnfinit(y^4-y^2+1,1); G=nfgaloisconj(K); h=G[1];g=G[4]')
pari('phi(a)=my(A=nfbasistoalg(K,a));A^3*Mod(subst(lift(A),y,h),K.pol)^2*Mod(subst(lift(A),y,g),K.pol)')
def lg(expr):
    for k in range(12):
        if int(pari(f'({expr})==Mod(y,K.pol)^{k}')): return k
    return -1
data=pickle.load(open('/tmp/epsdata.pkl','rb'))
um=[(u,(-lg(f'phi(nfalgtobasis(K,{u}))'))%12) for u in ['y','y-1']]
print('units',um)
for m in [6,12,18,24,36,48,72,144]:
    pari(f'B=idealstar(K,{m},2)'); cyc=[int(x) for x in pari('B.cyc')]
    rows=[([int(x) for x in pari(f'ideallog(K,{pi},B)')],k) for (p,j,pi,k) in data if m%p]
    rows+=[([int(x) for x in pari(f'ideallog(K,nfalgtobasis(K,{u}),B)')],k) for u,k in um]
    # solve over Z/12 by smith/hermite: brute force over cyclic parts with gcd
    gs=[math.gcd(12,c) for c in cyc]; space=math.prod(gs)
    if space>3*10**6: print(m,cyc,'space',space); continue
    sols=[]
    for t in itertools.product(*[range(gg) for gg in gs]):
        kk=[(12//gg)*ti for gg,ti in zip(gs,t)]
        if all(sum(a*b for a,b in zip(kk,L))%12==M%12 for L,M in rows): sols.append(kk)
    print(m,cyc,'solutions',len(sols),sols[:3],flush=True)
    if sols: break
