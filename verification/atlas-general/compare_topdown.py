"""Compare topdown_d{d}_n6.pkl (completeness_topdown.py) with components_d{d}_n6.pkl (components.py, BFS)."""
import pickle, sys, itertools, os
d, n = int(sys.argv[1]), 6
perms = list(itertools.permutations(range(n)))
def canon(S):
    return min(tuple(sorted(tuple(m[i] for i in p) for m in S)) for p in perms)
A = pickle.load(open(f'topdown_d{d}_n{n}.pkl', 'rb'))
fn = f'components_d{d}_n{n}.pkl'
B = {}
if os.path.exists(fn):
    for v in pickle.load(open(fn, 'rb')).values():
        B[canon([tuple(m) for m in v[2]])] = (v[0], v[1])
print(f'd={d}: topdown {len(A)}, BFS {len(B)}, common {len(set(A) & set(B))}, '
      f'only topdown {len(set(A) - set(B))}, only BFS {len(set(B) - set(A))}, '
      f'|S|,|P| agree on common: {all(A[k] == B[k] for k in set(A) & set(B))}, '
      f'classes topdown {sum(v[1] for v in A.values())} BFS {sum(v[1] for v in B.values())}')
