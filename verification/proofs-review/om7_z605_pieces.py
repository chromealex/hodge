# Z_605: triple join of binary sextics, blocks (0,1),(2,5),(3,4). Pieces = block-sum triples (j1,j2,j3).
import itertools
from collections import Counter
d=6
blocks=[(0,1),(2,5),(3,4)]
chars=[a for a in itertools.product(range(1,6),repeat=6) if sum(a)%6==0]
piece=lambda a: tuple((a[i]+a[j])%6 for i,j in blocks)
bypiece={}
for a in chars: bypiece.setdefault(piece(a),[]).append(a)
mid=lambda a: sum(a)==18
pers=[a for a in chars if mid(a) and all(mid(b) for b in bypiece[piece(a)])
      and all(mid(c) for c in bypiece[piece(tuple((5*x)%6 for x in a))])]
nonp=[a for a in chars if mid(a) and a not in set(pers)]
print('middle',sum(map(mid,chars)),'persistent',len(pers),'non-persistent',len(nonp))
zeros=Counter(sum(1 for j in piece(a) if j==0) for a in nonp)
print('non-persistent by #zero blocks',dict(zeros))
print('persistent pieces',sorted(Counter(tuple(sorted(piece(a))) for a in pers).items()))
print('nonpers pieces',sorted(Counter(tuple(sorted(piece(a))) for a in nonp).items()))
# type distribution in one-zero-block pieces
for p in sorted(set(tuple(sorted(piece(a))) for a in nonp)):
    pass
