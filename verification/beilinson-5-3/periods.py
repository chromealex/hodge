"""Periods of U at x0 (and 1/x0) on the rational lattice <e, M1 e, M1^2 e, M0 M1 e> of RESULTS-5-3 §1,
complex conjugation matrix, Deligne determinants D^± = det[ (∫_g Ω, ∫_g θΩ) ]_{g in H^±}."""
import sys, pickle
sys.path.insert(0, '../missing-lemma/cycle')
import mpmath as mp
mp.mp.dps = int(sys.argv[1]) if len(sys.argv) > 1 else 40
from hadamard_op import operator, coeffs
from ode_taylor import ODE, theta_to_D, circle
P = operator(); q = theta_to_D(P, None)
ode = ODE(q, [mp.mpc(0), mp.mpc(1), mp.mpc(-1)])
s = 28*mp.sqrt(19)/125; x0 = (s-1)/(s+1)
NC = int(mp.mp.dps/(-mp.log10(abs(x0)))) + 20
cm = [mp.mpf(t.numerator)/t.denominator for t in coeffs(NC)]
Y0 = [mp.mpc(mp.fsum(cm[n]*mp.ff(n, d)*x0**(n-d) for n in range(d, NC))) for d in range(4)]
up = [x0, x0+0.4j, mp.mpf('0.5')+0.4j, mp.mpf('0.5')]
loop1 = up + circle(mp.mpf(1), mp.mpf('0.5'))[1:] + up[::-1][1:]
loop0 = circle(mp.mpf(0), x0, n=24)
go = ode.run
V = {'e': Y0}
V['1'] = go(loop1, Y0); V['11'] = go(loop1, V['1']); V['01'] = go(loop0, V['1'])
pickle.dump({k: [str(t) for t in v] for k, v in V.items()}, open('vecs_x0_%d.pkl' % mp.mp.dps, 'wb'))
print('done x0 =', x0)
