"""Эквивалентность Γ-формы G(x) и пяти тождеств η ∝ v: коэффициенты c_k(w) при x^k (k=0..4) функции
y(w,x) = Σ Γ(6(n+x)+1)/Γ(n+x+1)^6 (w/6^6)^{n+x} — решения ПФ; находим матрицу T: c_k = Σ_j T_kj Q_j и опознаём T_kj."""
import mpmath as mp, pickle
mp.mp.dps = 40
src = open('../verify_point.py').read().split("Q = [Yend")[0].replace(
    "mp.mp.dps = int(sys.argv[1]) if len(sys.argv) > 1 else 30", "mp.mp.dps = 40")
exec(src)
w = (mp.mpf(3)/5)**6
def yth(x, d):  # theta^d y(w,x)
    s = 0
    for n in range(60):
        m = n + x
        s += mp.exp(mp.loggamma(6*m+1) - 6*mp.loggamma(m+1) + m*mp.log(w/6**6))*m**d
    return s
C = [list(mp.diffs(lambda x, d=d: yth(x, d), 0, 4)) for d in range(5)]   # C[d][k] = k! * coeff
Cm = mp.matrix(5, 5)
for k in range(5):
    for d in range(5): Cm[k, d] = C[d][k]/mp.factorial(k)
Qm = mp.matrix(5, 5)
for j in range(5):
    for d in range(5): Qm[j, d] = Yend[j][d]
T = Cm * mp.inverse(Qm)      # c_k = Σ_j T_kj Q_j
for k in range(5):
    row = [T[k, j] for j in range(5)]
    print('k=%d' % k, [mp.nstr(t, 15) for t in row])
    for j in range(5):
        t = T[k, j]
        print('    ', j, mp.identify(t.real, ['pi', 'pi**2', 'pi**3', 'pi**4', 'zeta(3)'], tol=mp.mpf(10)**-25),
              mp.identify(t.imag, ['pi', 'pi**2', 'pi**3', 'pi**4', 'zeta(3)'], tol=mp.mpf(10)**-25))
pickle.dump([[str(T[k, j]) for j in range(5)] for k in range(5)], open('/Volumes/KINGSTON/Hodge/missing-lemma-results/gamma_T.pkl', 'wb'))
