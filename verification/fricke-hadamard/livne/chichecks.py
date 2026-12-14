"""Finite checks on chi: (i) chi is well defined (eps(u)phi(u)=1 for units); (ii) chi*chi^c = N^3 and chi^h*chi^g = N^3
exactly (eps(a)eps(c a)=1 etc. on (O/6)^*); (iii) residual characters of chi^c, chi^h modulo the prime Q above 2 are trivial."""
import itertools, cypari2
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
pari('K=bnfinit(y^4-y^2+1,1); G=nfgaloisconj(K); e=G[2]; h=G[1]; g=G[4]; c=G[3]; B=idealstar(K,6,2); Q=idealprimedec(K,2)[1]')
pari('ga(s,a)=nfgaloisapply(K,s,a)')
pari('phi(a)=my(A=nfbasistoalg(K,a));A^3*Mod(subst(lift(A),y,h),K.pol)^2*Mod(subst(lift(A),y,g),K.pol)')
pari('eps(a)=my(L=ideallog(K,a,B)); Mod(y,K.pol)^(3*L[1]+2*L[2]+0*L[3])')
pari('chia(a)=eps(a)*phi(a)')
print('units:', [pari(f'chia(nfalgtobasis(K,{u}))') for u in ['y','y-1']])
# representatives of (O/6)^*: use generators of B and products
gens=[pari(f'B.gen[{i}]') for i in range(1,int(pari('#B.gen'))+1)]
cyc=[int(x) for x in pari('B.cyc')]
bad=0; badres=0; n=0
for ex in itertools.product(*[range(m) for m in cyc]):
    pari('a=1'); 
    for gi,k in zip(range(1,len(gens)+1),ex):
        if k: pari(f'a=nfeltmul(K,a,nfeltpow(K,B.gen[{gi}],{k}))')
    pari('a=nfalgtobasis(K,a)')
    n+=1
    N3=pari('Mod(norm(nfbasistoalg(K,a))^3,K.pol)')
    if pari('chia(a)*chia(ga(c,a))')!=N3 or pari('chia(ga(h,a))*chia(ga(g,a))')!=N3: bad+=1
    # residual: chi^c(a)=chi(c a) mod Q
    for s in ('c','h'):
        v=pari(f'nfalgtobasis(K,lift(chia(ga({s},a))) - 1)')
        if not bool(pari(f'{v}==[0,0,0,0]~')) and int(pari(f'idealval(K,{v},Q)'))<1: badres+=1
print('residues',n,'N^3 failures',bad,'residual failures',badres)
