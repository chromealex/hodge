"""Direction C (ii) extended: poset and work list over ALL monomial components found by component_search.py
(123 S6-classes: the 55 catalog classes + 68 new).  Coverage of a component = pair criterion + binary blocks on
Phi_T + every proved role whose support lies in P (join_blocks.census logic).  Needs component_search.pkl.
Writes poset_extended.pkl, prints summary."""
import os, sys, pickle
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
from multiprocessing import Pool
from persistence import persistent_characters
from poset import act, embeddings
import component_search as cs

_RS = None


def cover(T):
    global _RS
    import pair_quotient as pq, join_blocks as jb, hl_smooth as hs
    if _RS is None:
        _RS = hs.role_sets()
    P, cov = pq.covered(list(T))
    P = set(P)
    if jb.binary_blocks(tuple(T)):
        return T, frozenset(P), frozenset(P)
    cand = set()
    for sets in _RS.values():
        for R in sets:
            if R <= P:
                cand |= R
    return T, frozenset(P), frozenset((set(cov) | cand) & P)


if __name__ == '__main__':
    comps = list(pickle.load(open(os.path.join(HERE, 'component_search.pkl'), 'rb')))
    rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb'))
    known = {cs.canon(r['S']) for r in rows if r['PS'] == r['P'] and len(r['S']) == len(r['T1'])}
    with Pool(10) as pool:
        data = pool.map(cover, comps)
    C = [dict(T=T, P=P, cov=cv, cat=T in known) for T, P, cv in data]
    C.sort(key=lambda d: (len(d['T']), -len(d['P'])))
    n = len(C)
    emb = {}
    for i in range(n):
        for j in range(n):
            if len(C[i]['T']) < len(C[j]['T']):
                E = embeddings(C[i]['T'], C[j]['T'])
                if E:
                    emb[(i, j)] = E
    for i, d in enumerate(C):
        P = set(d['P']); new = set(P); inh = set()
        d['up'] = [j for j in range(n) if (i, j) in emb]
        for j in d['up']:
            for p in emb[(i, j)]:
                inv = [p.index(k) for k in range(6)]
                new -= {act(inv, a) for a in C[j]['P']}
                inh |= {act(inv, a) for a in C[j]['cov']} & P
        d['U'] = P - set(d['cov']) - inh
        d['own'] = d['U'] & new
        d['inh_gain'] = len(inh - set(d['cov']))
    pickle.dump(dict(C=C, emb=emb), open(os.path.join(HERE, 'poset_extended.pkl'), 'wb'))
    print('components', n, 'catalog', sum(d['cat'] for d in C), 'new', sum(not d['cat'] for d in C))
    print('full:', sum(1 for d in C if d['cov'] == d['P']), '(catalog %d, new %d)' % (
        sum(1 for d in C if d['cov'] == d['P'] and d['cat']), sum(1 for d in C if d['cov'] == d['P'] and not d['cat'])))
    print('containments', len(emb), ' maximal', sum(1 for d in C if not d['up']),
          ' catalog classes contained in a NEW bigger component:', sum(1 for i, d in enumerate(C) if d['cat'] and any(not C[j]['cat'] for j in d['up'])))
    print('coverage gained by inheritance:', sum(d['inh_gain'] for d in C))
    work = [d for d in C if d['own']]
    print('work list (open NEW classes): %d components (%d catalog, %d new), %d classes' % (
        len(work), sum(d['cat'] for d in work), sum(not d['cat'] for d in work), sum(len(d['own']) for d in work)))
    print('catalog work list now:', sum(1 for d in work if d['cat']), 'classes', sum(len(d['own']) for d in work if d['cat']))
    print('\nnew components: dim | |P| | covered | open | open&new | maximal | S')
    for d in C:
        if not d['cat']:
            print('%2d | %4d | %4d | %4d | %4d | %s | %s' % (len(d['T']), len(d['P']), len(d['cov']), len(d['U']), len(d['own']),
                  'max' if not d['up'] else '', d['T']))
    print('\ncatalog components whose open-new status changed (now carried by a new component):')
    for d in C:
        if d['cat']:
            up_new = [j for j in d['up'] if not C[j]['cat']]
            if up_new:
                print('  dim %d |P| %d open %d own %d  in new comps of dims %s' % (len(d['T']), len(d['P']), len(d['U']), len(d['own']),
                      sorted(len(C[j]['T']) for j in up_new)), d['T'])
