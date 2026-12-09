import cypari2,sys,json; pari=cypari2.Pari(); pari.allocatemem(3*10**9)
pari('read("mt2.gp")')
lab,coeffs,c,PMAX,LMAX=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5])
if len(sys.argv)>6: pari(f'TW=[{sys.argv[6]},{sys.argv[7]}]')
pari(f'setup({coeffs})'); from fractions import Fraction; c=Fraction(c)
out=[]; nt=0; ok=0
for p in [int(x) for x in pari(f'primes([3,{PMAX}])')]:
    ls=[int(l) for l in pari(f'select(l->(l-1)%{p}==0 && NE%l, primes([3,{LMAX}]))')]
    for i in range(len(ls)):
        for k in range(i+1,len(ls)):
            try: r=[int(x) for x in pari(f'mt2c({ls[i]},{ls[k]},{p})')]
            except Exception as e: out.append([ls[i],ls[k],p,'err',str(e)[:60]]); continue
            l1,l2,p_,Ip,jd,jn,lhs,rhs=r
            # test lhs == c*rhs mod p  (lhs = I*M12*den(j), rhs = num(j)*R12*den(M12))
            good=(lhs*c.denominator - c.numerator*rhs)%p==0 if c.denominator%p else None
            triv = (lhs%p==0 and rhs%p==0)
            out.append([l1,l2,p,lhs,rhs,good,triv]); nt+= (good is not None and not triv); ok+= bool(good) and not triv
print(lab,'pairs',len(out),'nontrivial',nt,'agree',ok,'fails',[o for o in out if o[5] is False][:5],'errs',[o for o in out if o[3]=='err'][:3])
json.dump(out,open(f'data/comp-{lab}.json','w'))
