"""L(U,2) and friends at the highest precision the trace data allows. usage: python3 lval.py BITS"""
import sys, os
BITS = int(sys.argv[1]); import glob as _g; D=os.path.abspath('data'); os.chdir('../common-conjectures'); [os.path.exists('u_fast_b53_%d.txt'%i) or os.symlink(f'{D}/u_part{i}.txt','u_fast_b53_%d.txt'%i) for i in range(4)]; sys.argv = [sys.argv[0], str(BITS)]
exec(open('lfun_search19_4.py').read().split("\nif __name__ == ")[0])
d = 30; kd = {p: kron(d, p) for p in U}
o = {'kd': kd, 'eps': lambda p: -1, 'bad': {2: [1], 3: [1, 4, 39, 108, 729], 5: [1, 0, 250, 0, 15625], 7: [1, 0, 245, 0, 7**6], 19: [1]}}
N = 2**10*19**4
print('need', need(N), 'have', PMAXDATA, flush=True)
assert need(N) <= PMAXDATA
o['L'] = need(N)
a = coeffs(o)
L = P.lfuncreate(P([P.vector(len(a), a), 0, P('[-1,0,0,1]'), 4, N, 1]))
print('checkfeq', P.lfuncheckfeq(L))
for s in ['2', '3', '4', '5/2']:
    print(f'L({s}) =', P.lfun(L, P(s)))
print("L'(2) =", P.lfun(L, 2, 1))
