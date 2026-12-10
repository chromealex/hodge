"""Independent exact rank replay of selected pairs, using unnormalized row elimination."""
import json, random, struct, sys
from pathlib import Path
p=980893
raw=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/ar116-spaces.bin').read_bytes()
n,=struct.unpack_from('<I',raw); assert n==158267 and len(raw)==4+236*n
rows=[x[3:] for x in struct.iter_unpack('<59I',raw[4:])]
ids=[x[:3] for x in struct.iter_unpack('<59I',raw[4:])]
assert len(set(ids))==n
assert all(0<=a<11 and 0<=b<11 for t,a,b in ids)
def rank(M):
    M=[list(r) for r in M]; k=0
    for col in range(len(M[0])):
        i=next((i for i in range(k,len(M)) if M[i][col]),None)
        if i is None:continue
        M[i],M[k]=M[k],M[i]; z=M[k][col]
        for j in range(k+1,len(M)):
            y=M[j][col]
            if y:M[j]=[(z*a-y*b)%p for a,b in zip(M[j],M[k])]
        k+=1
        if k==len(M):break
    return k
def mat(i):return [rows[i][14*j:14*(j+1)] for j in range(4)]
exc=[i for i,row in enumerate(rows) if any(row[14*j+k]!=(j==k) for j in range(4) for k in range(4))]
assert len(exc)==21
rng=random.Random(116); pairs=set()
while len(pairs)<5000:
    a,b=sorted(rng.sample(range(n),2));pairs.add((a,b))
for i in exc:
    for j in rng.sample(range(n),64):
        if i!=j:pairs.add(tuple(sorted((i,j))))
for i in range(len(exc)):
    for j in range(i):pairs.add(tuple(sorted((exc[i],exc[j]))))
hist={}
for a,b in sorted(pairs):
    r=rank(mat(a)+mat(b));assert r>=7;hist[r]=hist.get(r,0)+1
assert rank(mat(0)+mat(0))==4
A=[[int(i==j) for j in range(14)] for i in range(4)]
B=[r[:] for r in A]
for i in range(3):B[i][4+i]=1
assert rank(A+B)==7
B[2][6]=0
assert rank(A+B)==6
print(json.dumps({'status':'PASS','pairs':len(pairs),'rankHistogram':hist,'exceptionalPivots':len(exc),'syntheticRanks':[4,7,6]}))
