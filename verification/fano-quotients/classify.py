"""Classify uncovered persistent characters by their Shioda-Katsura block pieces."""
import os, sys, pickle, collections
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

def nonfermat_blocks(M):
    import join_blocks as jb
    return [b for b in jb.blocks(M) if any(sum(1 for i in b if m[i]) and any(m[i] not in (0, 6) for i in b) for m in M)]

def pieces(a, blocks):
    out = []
    for b in blocks:
        ab = [a[i] for i in b]; s = sum(ab) % 6
        ch = ab if s == 0 else ab + [6 - s]
        dim = len(ch) - 2
        p = sum(ch) // 6 - 1
        out.append((tuple(b), dim, p))
    return out

def verdict(a, M):
    nb = nonfermat_blocks(M)
    ps = pieces(a, nb)
    hard = [(b, d, p) for b, d, p in ps if d >= 3 or (d == 2 and p != 1)]
    return ps, hard

if __name__ == '__main__':
    rows = pickle.load(open('/tmp/remaining.pkl', 'rb'))
    tot = collections.Counter(); easy = collections.Counter(); kinds = collections.Counter()
    for M, P, R, B in rows:
        nb = nonfermat_blocks(M)
        sz = tuple(sorted(len(b) for b in nb))
        for a in R:
            ps, hard = verdict(a, M)
            tot[sz] += 1
            if not hard:
                easy[sz] += 1
            else:
                kinds[(sz, tuple(sorted((d, p) for _, d, p in hard)))] += 1
    print('remaining by non-Fermat block sizes', dict(tot))
    print('reducible to Lefschetz(1,1)+E^N', dict(easy), sum(easy.values()))
    for k, v in sorted(kinds.items(), key=lambda kv: -kv[1]):
        print(k, v)
