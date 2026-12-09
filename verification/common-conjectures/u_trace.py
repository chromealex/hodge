"""Frobenius trace of U_x = H^1(P^1_t, L_{1/6}(t) (x) L_{1/3}(x/t)) at split primes of K=Q(sqrt19),
x0 = (28 sqrt19 - 125)/(28 sqrt19 + 125), L_a(t) = Hyp(a,1-a;0,0)(y), y = t/(t-1) (or 1/y: convention test).
Compare u^2 with (a+a')^2 extracted from V (asai_extract.py)."""
import cypari2, sys
P = cypari2.Pari(); P.allocatemem(400*10**6)
P('H6=hgminit([1/6,5/6],[0,0]);H3=hgminit([1/3,2/3],[0,0])')
def trace_table(Hn, p, inv):
    T = {}
    for y in range(2, p):     # y != 0,1
        yy = pow(y, -1, p) if inv else y
        e = P(f'hgmeulerfactor({Hn},{yy},{p})')
        T[y] = -int(P(f'polcoef({e},1)'))
    return T
def u_at(p, s19, inv):
    x = (28*s19 - 125) * pow(28*s19 + 125, -1, p) % p
    T6, T3 = trace_table('H6', p, inv), trace_table('H3', p, inv)
    S = 0
    for t in range(2, p):                 # t != 0,1
        y1 = t * pow(t-1, -1, p) % p
        w = x * pow(t, -1, p) % p
        if w in (0, 1): continue
        y2 = w * pow(w-1, -1, p) % p
        if y1 in (0, 1) or y2 in (0, 1): continue
        S += T6[y1] * T3[y2]
    return -S
if __name__ == '__main__':
    ref = {17: 42, 31: 168, 59: 588, 61: 336, 67: 12, 71: 1416, 73: 1194, 79: 392, 101: 60, 103: 256, 107: 708}
    for inv in (False, True):
        print('inv =', inv)
        for p, r in ref.items():
            s = int(P(f'lift(sqrt(Mod(19,{p})))'))
            print(' p', p, 'ref |a+a\'|', r, ' u(+sqrt)', u_at(p, s, inv), ' u(-sqrt)', u_at(p, p-s, inv), flush=True)
