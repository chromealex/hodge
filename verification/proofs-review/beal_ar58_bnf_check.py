# AR55/58/59 inputs: K=Q(3^(1/3),2^(1/5)) degree 15. Class group, and injectivity of
# O_K^*/q-th powers -> (O_K/q^2)^*/q-th powers for q=11 (rank should be full unit rank 7).
import cypari2, time
pari = cypari2.Pari(); pari.allocatemem(6*10**9)
t0 = time.time()
pari('f=polcompositum(x^3-3,x^5-2)[1]; K=bnfinit(f,1);')
print('deg', pari('poldegree(f)'), 'sign', pari('K.sign'), 'Cl', pari('K.cyc'), 'time', round(time.time()-t0), flush=True)
for q in (7, 11, 13, 17):
    pari('q=%d; bid=idealstar(K, q^2, 1); U=concat(K.fu, [K.tu[2]]);' % q)
    r = pari('matrank(Mod(matconcat(vector(#K.fu,i, ideallog(K, nfbasistoalg(K,K.fu[i]), bid)~ )~),q) * 0 + Mod(matrix(#K.fu, #bid.cyc, i,j, if(bid.cyc[j]%q==0, ideallog(K,K.fu[i],bid)[j], 0)),q))')
    print('q=%d: rank of fund. units in (O/q^2)^*/q = %s of %s' % (q, r, pari('#K.fu')), flush=True)
print('bnfcertify...', flush=True)
t0 = time.time(); print('bnfcertify =', pari('bnfcertify(K)'), 'time', round(time.time()-t0), flush=True)
