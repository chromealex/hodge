"""Independent exact ranks, graph reduction and small exhaustive triple audits."""
import itertools,json,random,struct,sys
from pathlib import Path
p=980893
raw=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/ar117-spaces.bin').read_bytes()
n,=struct.unpack_from('<I',raw);assert n==158267 and len(raw)==4+n*184
rec=list(struct.iter_unpack('<46I',raw[4:]));ids=[x[:3] for x in rec];assert len(set(ids))==n
assert all(0<=a<11 and 0<=b<11 and S<11 for t,a,b,S,*_ in rec)

def matrix(r):return [list(r[4+i*14:4+(i+1)*14]) for i in range(3)]
def rank(M):
    M=[list(r) for r in M];k=0
    for col in range(len(M[0])):
        i=next((i for i in range(k,len(M)) if M[i][col]%p),None)
        if i is None:continue
        M[i],M[k]=M[k],M[i];z=M[k][col]%p
        for j in range(k+1,len(M)):
            y=M[j][col]%p
            if y:M[j]=[(z*a-y*b)%p for a,b in zip(M[j],M[k])]
        k+=1
        if k==len(M):break
    return k

def graph(A):
    a=[r[:] for r in A]
    for r in a:r[2]=(r[2]+r[4])%p
    assert a[2][2];z=pow(a[2][2],-1,p);a[2]=[x*z%p for x in a[2]]
    for i in range(2):z=a[i][2];a[i]=[(x-z*y)%p for x,y in zip(a[i],a[2])]
    assert all(a[i][j]==(i==j) for i in range(3) for j in range(3))
    return [r[3:] for r in a]

def diff(A,B):return [[(b-a)%p for a,b in zip(x,y)] for x,y in zip(A,B)]
def det(D,c):
    a,b,c0=([D[i][j] for j in c] for i in range(3))
    return (a[0]*(b[1]*c0[2]-b[2]*c0[1])-a[1]*(b[0]*c0[2]-b[2]*c0[0])+a[2]*(b[0]*c0[1]-b[1]*c0[0]))%p

def key(D):
    d=det(D,[0,1,2]);return None if not d else (det(D,[0,1,3])*pow(d,-1,p)%p,det(D,[0,2,3])*pow(d,-1,p)%p)
def shortcut(A,B,C):
    d,e=diff(A,B),diff(A,C);k,l=key(d),key(e)
    if k is not None and l is not None and k!=l:return False
    if (k is None)!=(l is None):
        if rank(d if k is None else e)==3:return False
    return rank(d+e)<=3
rng=random.Random(117);hist={};checks=0
for parity in [0,1]:
    idx=[i for i,r in enumerate(rec) if r[3]%2==parity];assert len(idx)==[86030,72237][parity]
    sel=rng.sample(idx,24);A={i:matrix(rec[i]) for i in sel};G={i:graph(A[i]) for i in sel}
    for i,j,k in itertools.combinations(sel,3):
        r=rank(A[i]+A[j]+A[k]);assert r==3+rank(diff(G[i],G[j])+diff(G[i],G[k]));assert shortcut(G[i],G[j],G[k])==(r<=6);assert r>=7
        hist[r]=hist.get(r,0)+1;checks+=1
O=[[0]*11 for _ in range(3)];D=[r[:] for r in O]
for i in range(3):D[i][i]=1
E=[[2*x%p for x in r] for r in D]
L=[r[:] for r in D];L[2]=[0]*11
J=[r[:] for r in O]
for i in range(3):J[i][i+4]=1
K=[[3*x%p for x in r] for r in J]
cases=[(O,D,E,True),(O,D,L,True),(O,J,K,True),(O,D,J,False)]
for A,B,C,want in cases:assert shortcut(A,B,C)==want and (rank(diff(A,B)+diff(A,C))<=3)==want
print(json.dumps({'status':'PASS','actualTriples':checks,'rankHistogram':hist,'syntheticCases':len(cases)}))
