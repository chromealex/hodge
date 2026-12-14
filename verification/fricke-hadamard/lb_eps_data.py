import cypari2,re,itertools,sys; pari=cypari2.Pari(); pari.allocatemem(2*10**9)
pari('K=bnfinit(y^4-y^2+1,1); G=nfgaloisconj(K); e=G[2];h=G[1];g=G[4];c=G[3]')
pari('phi(a)=my(A=nfbasistoalg(K,a));lift(A^3*Mod(subst(lift(A),y,h),K.pol)^2*Mod(subst(lift(A),y,g),K.pol))')
lines=[l for l in open('/home/user/hodge/verification/fricke-hadamard/lb_euler_9002_432.txt') if re.match(r'^\d+ ',l)]
data=[]  # (prime ideal index string, value chi(P))
for l in lines:
    p=int(l.split()[0]); cf=eval(l[l.index('('):l.index(')')+1])
    pari(f'f=nffactor(K,x^4+({cf[0]})*x^3+({cf[1]})*x^2+({cf[2]})*x+{cf[3]}); D=idealprimedec(K,{p})')
    nd=int(pari('#D'))
    # candidate chi values: if split, roots; else roots of x^2-poly in y=x^2
    if nd==4: vals=[pari(f'-polcoeff(f[{k},1],0)') for k in range(1,int(pari('#f[,1]'))+1)]
    else:
        pari(f'q=y2^2+({cf[1]})*y2+{cf[3]}; fq=nffactor(K,subst(q,y2,x))')
        vals=[pari(f'-polcoeff(fq[{k},1],0)') for k in range(1,int(pari('#fq[,1]'))+1)]
        if int(pari('#fq[,1]'))==1 and int(pari('poldegree(fq[1,1])'))==1: vals=vals  # double root
    for j in range(1,nd+1):
        P=f'D[{j}]'; fdeg=int(pari(f'{P}.f'))
        # chi(P) generates ideal prod_s s(P)^{n_s^{-1}}; pick val with v_P = expected
        n={'e':3,'h':2,'g':1,'c':0}
        exp_v=sum(n[s] for s in 'ehgc' if int(pari(f'idealval(K,nfgaloisapply(K,{s},{P}),{P})'))>0) if False else None
        cand=[v for v in vals if int(pari(f'idealval(K,{v},{P})'))==max(int(pari(f'idealval(K,{w},{P})')) for w in vals)]
        pari(f'pi=bnfisprincipal(K,{P})[2]')
        for v in cand[:1]:
            r=pari(f'nfeltdiv(K,{v},phi(pi))')
            data.append((p,j,pari('pi'),r))
print(len(data))
# root of unity check
for (p,j,pi,r) in data:
    o=pari(f'my(z=nfbasistoalg(K,{r})); for(k=0,11,if(z==Mod(y,K.pol)^k,return(k)));-1')
    if int(o)<0: print('not root of unity',p,j)
pari('U=K.fu; T=K.tu')
print('units', pari('K.tu'), pari('K.fu'))
import pickle; pickle.dump([(p,j,str(pi),int(pari(f'my(z=nfbasistoalg(K,{r})); for(k=0,11,if(z==Mod(y,K.pol)^k,return(k)));-1'))) for (p,j,pi,r) in data],open('/tmp/epsdata.pkl','wb'))
