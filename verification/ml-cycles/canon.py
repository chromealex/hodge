import itertools
def canon(t):
    parts=t.split('|')[1].strip().split(); q=parts[0][2:]; B=parts[1][2:].split(',')
    k=len(q); best=None
    for p in itertools.permutations(range(k)):
        key=(''.join(q[i] for i in p),tuple(sorted(''.join(b[i] for i in p) for b in B)))
        if best is None or key<best: best=key
    return best
