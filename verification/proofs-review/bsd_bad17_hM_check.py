# BSD cc30ab2: M = ray class field of Q(i) of modulus (1+i)^2 * (prime of norm 17); claim [M:K]=8, D_M=2^24*17^7, h(M)=1.
import cypari2
pari = cypari2.Pari(); pari.allocatemem(4*10**9)
pari('K=bnfinit(y^2+1,1);')
for pr in ('1+4*y', '1-4*y'):
    pari('f=idealmul(K, idealpow(K,1+y,2), %s); bnr=bnrinit(K,f,1);' % pr)
    print('modulus (1+i)^2*(%s): ray class group' % pr, pari('bnr.cyc'))
    pari('pol=polredbest(bnrclassfield(bnr,,2)); M=bnfinit(pol,1);')
    print(' deg', pari('poldegree(pol)'), ' disc', pari('factor(M.disc)'), ' Cl', pari('M.cyc'), ' certify', pari('bnfcertify(M)'))
