"""Recount of the 123 monomial Hodge-locus components (component_search.py) against origin/main (881e5c9).
For each component T (Z = GL.Phi_T, P = P(T)):
  base = pair_quotient ∪ hl_smooth roles (support ⊆ P) ∪ join_blocks binary blocks      (as in ATLAS step 1)
  FQ   = fano-quotients criteria F4 / J / J3 (verification/fano-quotients/census.classify) on P \\ base
  A    = direction-A criteria: join_quotient (J), cubic quotient (Q), PPP roles of the 6 certified types
covered = base ∪ FQ (= the criteria of ATLAS 0049e9b);  we also report what A adds beyond it.
Needs component_search.pkl (regenerate: python3 atlas/component_search.py, ~8 min on 6 cores).
Run: python3 atlas/recount_c.py   -> recount_c.txt (stdout), recount_c.pkl"""
import os, sys, pickle
from itertools import permutations
from multiprocessing import Pool
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..')); sys.path.insert(0, os.path.join(HERE, '..', 'fano-quotients'))

USEFUL_PPP = [((0, 1), (0, 3), (0, 3)), ((0, 1), (0, 3), (0, 2, 4)), ((0,), (0, 3), (0, 2, 4)),
              ((0, 1), (0, 1), (0, 3)), ((0,), (0, 1), (0, 2, 4)), ((0,), (0, 3), (0, 3))]
_RS = None
_PPP = None


def init(ppp):
    global _PPP
    _PPP = ppp


def job(T):
    global _RS
    import pair_quotient as pq, join_blocks as jb, hl_smooth as hs, join_quotient as jq
    from census import classify
    if _RS is None:
        _RS = hs.role_sets()
    P, cov = pq.covered(list(T)); P = set(P)
    base = set(cov) & P
    for sets in _RS.values():
        for R in sets:
            if R <= P:
                base |= R
    if jb.binary_blocks(tuple(T)):
        base = set(P)
    fq = {a for a in P - base if any(classify(a, list(T)).values())}
    A = jq.join_covered(list(T), P) | jq.cubic_covered(list(T), P)
    for rs in _PPP:
        for R in rs:
            if R <= P:
                A |= R
    return T, P, base, fq, A & P


if __name__ == '__main__':
    import ppp_types as pt
    sup = pt.supports()
    PERMS = list(permutations(range(6)))
    ppp = [{frozenset(tuple(a[p.index(i)] for i in range(6)) for a in sup[n]) for p in PERMS} for n in USEFUL_PPP]
    comps = list(pickle.load(open(os.path.join(HERE, 'component_search.pkl'), 'rb')))
    rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb')) if os.path.exists(os.path.join(HERE, 'structure_data.pkl')) else None
    import component_search as cs
    known = {cs.canon(r['S']) for r in rows if r['PS'] == r['P'] and len(r['S']) == len(r['T1'])} if rows else set()
    with Pool(10, initializer=init, initargs=(ppp,)) as pool:
        res = pool.map(job, comps)
    res.sort(key=lambda r: (len(r[0]), -len(r[1])))
    out = []
    tP = tb = tc = tca = 0
    print('| # | catalog | dim | P | base | +FQ | covered | +A beyond | covered+A | gap | S |')
    print('|---|---|---|---|---|---|---|---|---|---|---|')
    for k, (T, P, base, fq, A) in enumerate(res):
        cov = base | fq; extra = (A - cov); ca = cov | A
        tP += len(P); tb += len(base); tc += len(cov); tca += len(ca)
        out.append(dict(T=T, P=P, base=base, fq=fq, A=A, cat=T in known))
        print('| %d | %s | %d | %d | %d | %d | %d | %d | %d | %d | %s |' % (k, 'cat' if T in known else 'new', len(T), len(P), len(base),
              len(fq), len(cov), len(extra), len(ca), len(P) - len(ca), ' + '.join(''.join('%d' % e for e in m) for m in T)))
    pickle.dump(out, open(os.path.join(HERE, 'recount_c.pkl'), 'wb'))
    full = [d for d in out if d['base'] | d['fq'] >= d['P']]
    fullA = [d for d in out if d['base'] | d['fq'] | d['A'] >= d['P']]
    print()
    print('components', len(out), '(catalog %d, new %d)' % (sum(d['cat'] for d in out), sum(not d['cat'] for d in out)))
    print('classes: persistent %d, base %d, covered (base+FQ) %d, covered+A %d' % (tP, tb, tc, tca))
    print('full with base: %d; full with base+FQ: %d (catalog %d, new %d); with +A: %d' % (
        sum(d['base'] >= d['P'] for d in out), len(full), sum(d['cat'] for d in full), sum(not d['cat'] for d in full), len(fullA)))
    print('A adds beyond FQ: %d classes in %d components' % (sum(len(d['A'] - d['base'] - d['fq']) for d in out),
          sum(1 for d in out if d['A'] - d['base'] - d['fq'])))
    print('\nnot full (base+FQ+A):')
    for d in out:
        g = d['P'] - d['base'] - d['fq'] - d['A']
        if g:
            print('  %s dim %d |P| %d gap %d  T=%s  gap sample %s' % ('cat' if d['cat'] else 'new', len(d['T']), len(d['P']), len(g), d['T'], sorted(g)[:4]))
