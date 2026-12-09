"""Direction C (ii): containment poset of the 72 Hodge-locus components through Fermat (ATLAS.md, S = T1),
recursion step (2), and the reduced list of components that still need HC.

Z_A = GL.Phi_{S_A} near Fermat (smooth, tangent span S_A).  For g in Stab(Fermat) = S6 x torus, the germ Z_A
lies in g Z_B iff sigma(S_A) <= S_B for a permutation sigma (tangent spaces; the torus preserves monomials).
Then P(S_B) <= sigma P(S_A) and the classes of P(S_A) not coming from B are NEW on Z_A.
Inheritance: a class proved algebraic on the very general member of a family is algebraic on every member
(specialisation of cycles), so covered(B) pulls back to every A inside B; also from any catalog family C
(not necessarily a component) with sigma(S_A) <= M_C.
Needs structure_data.pkl.  Writes poset.pkl and prints the tables used in reports/C.md."""
import os, sys, pickle
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
from itertools import permutations
from persistence import persistent_characters

PERMS = list(permutations(range(6)))


def act(p, v):
    return tuple(v[p[i]] for i in range(6))


def embeddings(SA, SB):
    """All permutations p with p(SA) <= SB."""
    SB = set(SB)
    return [p for p in PERMS if all(act(p, m) in SB for m in SA)]


def canon(S):
    return min(tuple(sorted(act(p, m) for m in S)) for p in PERMS)


if __name__ == '__main__':
    rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb'))
    comps = [r for r in rows if r['PS'] == r['P'] and len(r['S']) == len(r['T1'])]
    assert len(comps) == 72
    # covered on the whole component GL.Phi_S (S may be larger than M): recompute where S != M
    import pair_quotient as pq, join_blocks as jb
    for r in comps:
        r['Sset'] = frozenset(r['S'])
        if set(r['S']) != set(r['M']):
            _, cov = pq.covered(list(r['S']))
            u = set(r['P']) if jb.binary_blocks(tuple(r['S'])) else (set(cov) | set(r['roles'])) & set(r['P'])
            print('S != M:', r['M'], '|S|', len(r['S']), 'covered on Phi_M', len(r['covered']),
                  'covered on Phi_S', len(u), 'of', len(r['P']))
            r['covered_S'] = frozenset(u)
        else:
            r['covered_S'] = r['covered']
    n = len(comps)
    canons = [canon(r['S']) for r in comps]
    print('distinct components up to S6:', len(set(canons)), 'of', n)
    # containment
    emb = {}
    for i in range(n):
        for j in range(n):
            if i != j and len(comps[i]['S']) < len(comps[j]['S']):
                E = embeddings(comps[i]['S'], comps[j]['S'])
                if E:
                    emb[(i, j)] = E
    up = {i: [j for j in range(n) if (i, j) in emb] for i in range(n)}
    down = {j: [i for i in range(n) if (i, j) in emb] for j in range(n)}
    cover_rel = [(i, j) for (i, j) in emb if not any((i, k) in emb and (k, j) in emb for k in range(n))]
    print('containments (i < j):', len(emb), ' covering relations:', len(cover_rel))
    maximal = [i for i in range(n) if not up[i]]
    minimal = [i for i in range(n) if not down[i]]
    print('maximal components:', len(maximal), ' minimal:', len(minimal))
    # catalog containment (all 221 families as monomial sets M_C)
    allf = rows
    cat_up = {}
    for i, r in enumerate(comps):
        cat_up[i] = []
        for c in allf:
            if c['M'] == r['M'] or len(c['M']) <= len(r['S']):
                continue
            E = embeddings(r['S'], c['M'])
            if E:
                cat_up[i].append((c, E))
    # effective coverage and new classes
    info = []
    for i, r in enumerate(comps):
        P = set(r['P'])
        eff = set(r['covered_S'])
        from_comp = set(); from_cat = set()
        new = set(P)
        for j in up[i]:
            for p in emb[(i, j)]:
                inv = [p.index(k) for k in range(6)]          # act(inv, act(p, v)) = v
                PB = {act(inv, a) for a in comps[j]['P']}
                new -= PB
                from_comp |= {act(inv, a) for a in comps[j]['covered_S']} & P
        for c, E in cat_up[i]:
            for p in E:
                inv = [p.index(k) for k in range(6)]
                from_cat |= {act(inv, a) for a in c['covered']} & P
        eff |= from_comp | from_cat
        U = P - eff
        info.append(dict(i=i, M=r['M'], S=r['S'], dim=len(r['S']), P=len(P), cov=len(r['covered_S']),
                         eff=len(eff), gain_comp=len(from_comp - set(r['covered_S'])),
                         gain_cat=len(from_cat - set(r['covered_S']) - from_comp), U=U, new=new,
                         up=up[i], down=down[i], cat_up=len(cat_up[i])))
    # source of uncovered classes: own = uncovered classes that are NEW on this component
    for d in info:
        d['own'] = d['U'] & d['new']
        d['inherited_open'] = d['U'] - d['new']
    pickle.dump(dict(comps=[(r['M'], r['S']) for r in comps], emb=emb, cover=cover_rel, info=info),
                open(os.path.join(HERE, 'poset.pkl'), 'wb'))
    full0 = [d for d in info if d['cov'] == d['P']]
    full1 = [d for d in info if not d['U']]
    print('full (own proofs):', len(full0), ' full after inheritance:', len(full1))
    need = [d for d in info if d['own']]
    print('components with uncovered NEW classes (must be attacked themselves):', len(need))
    print('components whose uncovered classes all come from a bigger component:',
          sum(1 for d in info if d['U'] and not d['own']))
    print()
    print('idx | dim | |P| | cov | +comp | +cat | open | open&new | up | down | M')
    for d in sorted(info, key=lambda d: (d['dim'], -d['P'])):
        print('%3d | %2d | %4d | %4d | %3d | %3d | %4d | %4d | %s | %s | %s' % (
            d['i'], d['dim'], d['P'], d['cov'], d['gain_comp'], d['gain_cat'], len(d['U']), len(d['own']),
            d['up'], d['down'], d['M']))
