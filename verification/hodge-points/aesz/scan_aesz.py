"""Таблицы для операторов AESZ: для каждого p и t mod p — эйлеров множитель (engine.py), признаки:
 spl = множитель приводим над Z (2+2: аттрактор ранга 2 / расщепление), lam = ≥4 корней ±p^3 в Λ² (класс в Λ²₀ U, тип 1/π²).
python3 scan_aesz.py OPS PMAX OUTDIR [ids]"""
import sys, os, json, time, multiprocessing as mp
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
if __name__ == '__main__':
    OPS, PMAX, OUT = sys.argv[1], int(sys.argv[2]), sys.argv[3]
    IDS = sys.argv[4].split(',') if len(sys.argv) > 4 else None
else:
    PMAX = int(os.environ.get('PMAX', 43))
def lam2_count(c, p):
    # c = (e1,e2,e3,e4): x^4 + e1 x^3 + e2 x^2 + e3 x + e4 ; корни α_i; считаем α_iα_j = ±p^3
    import cypari2
    from engine import pari
    L = pari(f'my(Q=x^4+({c[0]})*x^3+({c[1]})*x^2+({c[2]})*x+({c[3]})); polresultant(subst(Q,x,y), y^4*subst(Q,x,x/y), y)')
    # результант даёт корни α_iα_j для всех упорядоченных пар (включая i=j: α_i^2); степень 16
    m = 0
    for r in (p**3, -p**3):
        P = L
        while pari(f'subst({P},x,{r})') == 0:
            P = pari(f'({P})/(x-({r}))'); m += 1
    # вычесть диагональ i=j: корни α с α^4 = p^6 (α^2 = ±p^3)
    Q = pari(f'x^4+({c[0]})*x^3+({c[1]})*x^2+({c[2]})*x+({c[3]})')
    d = 0
    while True:
        g = pari(f'gcd({Q}, x^4-{p**6})')
        if pari(f'poldegree({g})') == 0: break
        d += int(pari(f'poldegree({g})')); Q = pari(f'({Q})/({g})')
    return m - d
def work(row):
    aesz, nn, pol = row
    from engine import Op, pari
    from sympy import primerange
    out = {'aesz': aesz, 'nn': nn, 'primes': {}}
    try:
        op = Op([x.strip() for x in pol.strip('[]').split(',')], aesz)
    except Exception as e:
        out['error'] = str(e); return out
    lead = op.lead
    for p in primerange(7, PMAX+1):
        if p in op.badp or lead.numerator % p == 0: continue
        t0 = time.time()
        try:
            E = op.euler_all(p)
        except Exception as e:
            out['primes'][p] = {'error': str(e)[:200]}; continue
        rec = {}
        for t, v in E.items():
            if v is None or v[4] == 0: rec[t] = 'x'; continue
            fac = pari(f'my(F=factor(x^4+({v[0]})*x^3+({v[1]})*x^2+({v[2]})*x+{v[3]})); if(#F[,1]==1 && F[1,2]==1, 1, 2)')
            m = lam2_count(v, p)
            rec[t] = [int(v[0]), int(v[1]), int(v[4]), int(fac), m]
        out['primes'][p] = {'tail': op.last_tail, 'time': round(time.time()-t0, 1), 'E': rec}
    return out
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    rows = [l.strip().split('|') for l in open(OPS) if l.strip()]
    if IDS: rows = [r for r in rows if r[0] in IDS]
    rows = [r for r in rows if not os.path.exists(f'{OUT}/aesz_{r[0]}.json')]
    with mp.Pool(int(os.environ.get('NPROC', 4)), maxtasksperchild=1) as P:
        for res in P.imap_unordered(work, rows):
            json.dump(res, open(f"{OUT}/aesz_{res['aesz']}.json", 'w'))
            print(res['aesz'], res.get('error', ''), {p: v.get('time') for p, v in res['primes'].items()}, flush=True)
