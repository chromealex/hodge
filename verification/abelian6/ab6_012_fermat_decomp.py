import sys
from math import gcd
from itertools import combinations
from functools import lru_cache
def units(N): return [u for u in range(1,N) if gcd(u,N)==1]
def is_hodge(ch,N):
    if sum(ch)%N or len(ch)%2 or any(c%N==0 for c in ch): return False
    k=len(ch)//2
    return all(sum((u*c)%N for c in ch)==k*N for u in units(N))
def decomps(ms,N,maxlen):
    ms=tuple(sorted(ms))
    @lru_cache(None)
    def rec(ms):
        if not ms: return [[]]
        first=ms[0]; rest=list(ms[1:]); out=[]
        for L in range(1,maxlen):
            for comb in set(combinations(range(len(rest)),L)):
                sub=(first,)+tuple(rest[i] for i in comb)
                if is_hodge(sub,N):
                    rem=tuple(x for i,x in enumerate(rest) if i not in comb)
                    for d in rec(rem): out.append([sub]+d)
                    if out: return out
        return out
    return rec(ms)
if __name__=="__main__":
  N=int(sys.argv[1]); ms=list(map(int,sys.argv[2].split(','))); ml=int(sys.argv[3]) if len(sys.argv)>3 else len(ms)
  print("hodge whole:",is_hodge(ms,N))#:',is_hodge(ms,N))
  d=decomps(ms,N,ml)
  print(d[:1] if d else 'NOT decomposable with pieces of length <',ml)
