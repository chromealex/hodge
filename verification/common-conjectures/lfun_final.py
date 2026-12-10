"""Verify FE and compute central data of L(U_Q (x) chi_30, s): N = 2^10 * 19^4, k=4, Gamma_C(s)Gamma_C(s-1).
Local: 2,19 factor 1; 3: u3=-4 (twisted); 5: (1+125X^2)^2; 7: 1+245X^2+7^6X^4 (eps=-1); inert eps=-1."""
import sys
BITS = int(sys.argv[1]); sys.argv = [sys.argv[0], str(BITS)]
exec(open('lfun_search19_4.py').read().split("\nif __name__ == ")[0])
P(f'default(realbitprecision,{BITS})')
d = 30; kd = {p: kron(d, p) for p in U}
o = {'kd': kd, 'eps': lambda p: -1, 'bad': {2: [1], 3: [1, 4, 39, 108, 729], 5: [1, 0, 250, 0, 15625], 7: [1, 0, 245, 0, 7**6], 19: [1]}}
N = 2**10*19**4
o['L'] = min(PMAXDATA, need(N)); print('need', need(N), 'have', PMAXDATA)
a = coeffs(o)
print('first coeffs', a[:30])
v = P.vector(len(a), a)
L = P.lfuncreate(P([v, 0, P('[-1,0,0,1]'), 4, N, 1]))
print('checkfeq', P.lfuncheckfeq(L))
Lm = P.lfuncreate(P([v, 0, P('[-1,0,0,1]'), 4, N, -1]))
print('checkfeq w=-1', P.lfuncheckfeq(Lm))
print('L(2) =', P.lfun(L, 2))
print('L(2.5)=', P.lfun(L, P('5/2')), ' L(3)=', P.lfun(L, 3))
print('derivative L\x27(2) =', P.lfun(L, 2, 1))
json.dump(a, open('uq_coeffs.json', 'w'))
