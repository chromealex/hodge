"""Usage: python3 check_bound.py m [--reichelt]  -> worst K_ub/q_n over n<219 and Laurent tail."""
import sys, json, dp
m = int(sys.argv[1])
lads = list(json.load(open('daley_rows.json')).values())
if '--reichelt' in sys.argv: lads += list(json.load(open('extra_rows.json')).values())
ch = dp.Chain(lads); cf = dp.convergents(220); worst = (0, None, None)
for n in range(219):
    a, p, q = cf[n]
    K, how = dp.interval_bound(ch, m, p, q)
    if K / q > worst[0]: worst = (float(K / q), n, how)
print('m=%d worst K_ub/q_n=%.6f at n=%d %s; tail ratio=%.3e' % (m, worst[0], worst[1], worst[2], dp.tail_ok(m, cf[219][2])[0]))
print('EXCLUDED' if worst[0] < 1 and dp.tail_ok(m, cf[219][2])[1] else 'NOT EXCLUDED')
