import re,sys,collections
def load(f):
  d={}
  for L in open(f):
    m=re.match(r'T k=(\d) \|q=(\S+) b=(\S+) f=\S+ tot=(\d+) .*msup=(\S+) .*targ=(\S+):(\d+):\S+ (\S+):(\d+):\S+ (\S+):(\d+):',L)
    if not m: continue
    key=(m.group(2),m.group(3)); ms=float(m.group(5))
    if ms<=0: continue
    d[key]=(int(m.group(4)),ms,int(m.group(7))/ms,int(m.group(9))/ms,int(m.group(11))/ms)
  return d
D=sys.argv[1]; K=sys.argv[2]
P={p:load(f'/tmp/mllogs/v2/g13_D{D}_k{K}_p{p}.txt') for p in (101,103,107,109)}
common=set(P[101])&set(P[109])
print('types',{p:len(P[p]) for p in P},'common split',len(common), 'all4', len(common&set(P[103])&set(P[107])))
for idx,name in ((3,'G2 -1/80^3'),(2,'G1 -(3/4)^6'),(4,'5/3')):
  sc=[]
  for k in common:
    a,b=P[101][k][idx],P[109][k][idx]
    inert=[P[p][k][idx] for p in (103,107) if k in P[p]]
    sc.append((min(a,b),a,b,inert,k))
  sc.sort(reverse=True)
  print(name); [print('  ',s) for s in sc[:6]]
