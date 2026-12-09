"""Direction C (ii), tables: S6-classes of the 72 components, Hasse diagram up to S6, sub-components of the
full components with their new classes, and the reduced list of components that still need HC.
Needs structure_data.pkl and poset.pkl (poset.py)."""
import os, sys, pickle
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..'))
from poset import act, canon, embeddings

rows = pickle.load(open(os.path.join(HERE, 'structure_data.pkl'), 'rb'))
D = pickle.load(open(os.path.join(HERE, 'poset.pkl'), 'rb'))
comps = [r for r in rows if r['PS'] == r['P'] and len(r['S']) == len(r['T1'])]
info, emb = D['info'], D['emb']
n = len(comps)
cls = {}
for i, r in enumerate(comps):
    cls.setdefault(canon(r['S']), []).append(i)
rep = {i: min(v) for v in cls.values() for i in v}
reps = sorted(set(rep.values()), key=lambda i: (len(comps[i]['S']), -len(comps[i]['P'])))
name = {i: 'C%02d' % k for k, i in enumerate(reps)}
for i in range(n):
    name[i] = name[rep[i]]
print('S6 classes:', len(reps), ' duplicate catalog entries:', n - len(reps))
for v in cls.values():
    if len(v) > 1:
        print('   same component up to S6:', v)


def short(S):
    return ' + '.join(''.join('x%d%s' % (k, '^%d' % e if e > 1 else '') for k, e in enumerate(m) if e) for m in S)


# Hasse diagram on classes
E = {(rep[i], rep[j]) for (i, j) in emb}
cover = sorted({(a, b) for (a, b) in E if not any((a, c) in E and (c, b) in E for c in reps)})
print('\nclass-level containments', len(E), 'covering relations', len(cover))
full = {i for i in range(n) if info[i]['cov'] == info[i]['P']}
print('\n## classes: name | dim | |P| | covered | full | open | open & new | maximal? | S')
for i in reps:
    d = info[i]
    print('%s | %d | %d | %d | %s | %d | %d | %s | %s' % (name[i], d['dim'], d['P'], d['cov'], 'FULL' if i in full else '',
          len(d['U']), len(d['own']), 'max' if not d['up'] else '', short(comps[i]['S'])))
print('\n## Hasse (covering relations, smaller < bigger)')
for b in reps:
    below = [a for (a, bb) in cover if bb == b]
    if below:
        print('%s (dim %d) covers: %s' % (name[b], info[b]['dim'], ', '.join('%s(dim %d)' % (name[a], info[a]['dim']) for a in below)))
print('\n## full components: sub-components and their new classes (relative to the full one)')
for b in reps:
    if b not in full:
        continue
    subs = sorted({rep[a] for a in info[b]['down']}, key=lambda a: info[a]['dim'])
    parts = []
    for a in subs:
        # use the original index pair if it exists, else any member of the class
        pairs = [(x, y) for (x, y) in emb if rep[x] == a and rep[y] == b]
        x, y = pairs[0]
        Pa = set(comps[x]['P'])
        newsets = []
        for p in emb[(x, y)]:
            inv = [p.index(k) for k in range(6)]
            newsets.append(Pa - {act(inv, c) for c in comps[y]['P']})
        nmin = min(len(s) for s in newsets)
        nnew = len(newsets[0])
        cov_new = len(newsets[0] & set(info[x]['U']))
        parts.append('%s: +%d new%s, %s' % (name[a], nnew, '' if all(len(s) == nnew for s in newsets) else '(var)',
                                             'all covered' if cov_new == 0 else '%d open' % cov_new))
    print('%s (dim %d, |P| %d): %s' % (name[b], info[b]['dim'], info[b]['P'], '; '.join(parts) if parts else 'no sub-components'))
# reduced work list
print('\n## components with open NEW classes (minimal work list), up to S6')
tot = 0
for i in reps:
    d = info[i]
    if d['own']:
        tot += len(d['own'])
        print('%s dim %d |P| %d open %d of which new %d   up=%s' % (name[i], d['dim'], d['P'], len(d['U']), len(d['own']),
              sorted({name[j] for j in d['up']})))
print('total open new classes (one rep per S6 class):', tot,
      '  total open classes over classes:', sum(len(info[i]['U']) for i in reps))
print('\n## components whose open classes all come from bigger components')
for i in reps:
    d = info[i]
    if d['U'] and not d['own']:
        # which bigger components carry them
        src = set()
        for j in d['up']:
            for p in emb[(i, j)]:
                inv = [p.index(k) for k in range(6)]
                if d['U'] & {act(inv, c) for c in comps[j]['P']}:
                    src.add(name[j])
        print('%s dim %d open %d -> carried by %s' % (name[i], d['dim'], len(d['U']), sorted(src)))
# open new classes persisting in a bigger catalog (non-component) family
print('\n## open new classes that persist on a bigger catalog family (T1 > S, not a certified component)')
for i in reps:
    d = info[i]
    if not d['own']:
        continue
    S = comps[i]['S']; got = set(); fams = 0
    for c in rows:
        if len(c['M']) <= len(S):
            continue
        Es = embeddings(S, c['M'])
        if not Es:
            continue
        for p in Es:
            inv = [p.index(k) for k in range(6)]
            g = d['own'] & {act(inv, a) for a in c['P']}
            if g:
                fams += 1; got |= g
    print('%s: %d of %d open new classes persist on some bigger catalog family (%d family-embeddings)' % (
        name[i], len(got), len(d['own']), fams))
pickle.dump(dict(name=name, rep=rep, reps=reps, cover=cover), open(os.path.join(HERE, 'poset_classes.pkl'), 'wb'))
