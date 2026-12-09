import sys
from collections import Counter
from classify_pieces import classify
C=Counter(); G=Counter(); tot=0
for line in open(sys.argv[1]):
    if ' : ' not in line or not line.split(' : ')[1].strip(): continue
    S, gs, out = classify(line.strip())
    for a, desc in out:
        tot+=1
        kinds = tuple(sorted(x[0] for x in desc))
        C['anyV' if 'V' in kinds else ('allsplit' if set(kinds)=={'split'} else 'rigid-join')]+=1
        # sizes of rigid non-Fermat pieces
        if 'V' not in kinds and set(kinds)!={'split'}:
            G[tuple(sorted((x[0],x[1]) for x in desc if x[0]!='F'))]+=1
print(tot, C)
for k,v in G.most_common(): print(v,k)
