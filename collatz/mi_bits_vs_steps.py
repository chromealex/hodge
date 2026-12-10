import math, random
from collections import Counter
M=1<<20
S=[0]*M; K=[0]*M
S[1]=0
for n in range(2,M):
  x=n;c=k=0
  while x>=n:
    if x&1: x=3*x+1;k+=1
    else: x>>=1
    c+=1
  S[n]=c+S[x]; K[n]=k+K[x]
odd=list(range(1,M,2))
def MI(xs,ys):
  N=len(xs); cx=Counter(xs); cy=Counter(ys); cxy=Counter(zip(xs,ys))
  return sum(v/N*math.log2(v*N/(cx[a]*cy[b])) for (a,b),v in cxy.items())
print('MI(bits n mod 2^j ; S mod b) in bits, with shuffled baseline')
for b in (2,3,4,5,6,10):
  ys=[S[n]%b for n in odd]; sh=ys[:]; random.shuffle(sh)
  row=[]
  for j in (2,4,6,8,10):
    xs=[(n>>1)%(1<<(j-1)) for n in odd]
    row.append(f'{MI(xs,ys):.4f}/{MI(xs,sh):.4f}')
  print('S mod',b,row)
for b in (2,3,4,5):
  ys=[K[n]%b for n in odd]; sh=ys[:]; random.shuffle(sh)
  row=[]
  for j in (2,4,6,8,10):
    xs=[(n>>1)%(1<<(j-1)) for n in odd]
    row.append(f'{MI(xs,ys):.4f}/{MI(xs,sh):.4f}')
  print('K mod',b,row)
# high bits: top 8 bits of n among 20-bit odd numbers vs S mod 3
hi=[n for n in odd if n>=1<<19]
for b in (2,3):
  ys=[S[n]%b for n in hi]; sh=ys[:]; random.shuffle(sh)
  xs=[n>>12 for n in hi]
  print('top8 bits vs S mod',b, f'{MI(xs,ys):.4f}/{MI(xs,sh):.4f}')
import pickle; pickle.dump((S,K),open('SK.pkl','wb'))
