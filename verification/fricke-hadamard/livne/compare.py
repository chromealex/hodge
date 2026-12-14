"""Livne comparison over F=Q(zeta12): for each degree-1 prime P of F above p in the covering set,
char poly of Frob_p on V from exact traces (q=p, p^2), roots in F, W_{-tau}(Frob_P) = roots with v_P in {0,2}
(Newton above Hodge for the T-eigen subcrystal), compared with chi(cP)+chi(hP); also determinants."""
import re, glob, cypari2
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
pari('K=bnfinit(y^4-y^2+1,1); G=nfgaloisconj(K); e=G[2]; h=G[1]; g=G[4]; c=G[3]; B=idealstar(K,6,2)')
pari('phi(a)=my(A=nfbasistoalg(K,a));A^3*Mod(subst(lift(A),y,h),K.pol)^2*Mod(subst(lift(A),y,g),K.pol)')
pari('eps(a)=my(L=ideallog(K,a,B)); Mod(y,K.pol)^(3*L[1]+2*L[2]+0*L[3])')
pari('chi(P)=my(pi=bnfisprincipal(K,P)[2]); eps(pi)*phi(pi)')
tr={}
for f in glob.glob('tr_*.txt'):
    for l in open(f):
        a=l.split()
        if len(a)==4: tr[(int(a[0]),int(a[1]))]=int(a[3])
ps=sorted(set(p for p,_ in tr))
allok=True
for p in ps:
    a1=tr[(p,1)]; a2=tr[(p,2)]
    e2=(a1*a1-a2)//2; assert (a1*a1-a2)%2==0
    Pq=f'x^4-({a1})*x^3+({e2})*x^2-({a1}*{p}^3)*x+{p}^6'
    pari(f'Pq={Pq}; fa=nffactor(K,Pq); D=idealprimedec(K,{p})')
    nroots=int(pari('#fa[,1]'))
    assert nroots==4, (p,'roots not in F')
    roots=[pari(f'-polcoeff(fa[{k},1],0)') for k in range(1,5)]
    for j in range(1,5):
        vals=[int(pari(f'idealval(K,{r},D[{j}])')) for r in roots]
        assert sorted(vals)==[0,1,2,3], (p,j,vals)
        Wm=[r for r,v in zip(roots,vals) if v in (0,2)]
        trW=pari(f'({Wm[0]})+({Wm[1]})'); detW=pari(f'({Wm[0]})*({Wm[1]})')
        pari(f'P=D[{j}]; cP=nfgaloisapply(K,c,P); hP=nfgaloisapply(K,h,P)')
        trC=pari('chi(cP)+chi(hP)'); detC=pari('chi(cP)*chi(hP)')
        ok = bool(pari(f'Mod({trW},K.pol)==({trC})')) and bool(pari(f'Mod({detW},K.pol)==({detC})'))
        allok &= ok
        print(p, j, 'a_p',a1, 'trW', pari(f'lift(Mod({trW},K.pol))'), 'chi', pari(f'lift({trC})'), 'det ok' if bool(pari(f'Mod({detW},K.pol)==({detC})')) else 'DET MISMATCH', 'OK' if ok else 'MISMATCH')
print('ALL OK' if allok else 'FAILURES')
