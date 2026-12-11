import re,glob,sys,collections
sys.path.insert(0,'/home/user/hodge/verification/ml-cycles'); from canon import canon
def conc(p):
  d=collections.defaultdict(set); ntypes=set()
  w={'G2':(-pow(512000,-1,p))%p}
  for f in glob.glob(f'/home/user/work/odd/d6k5_p{p}_s*.txt'):
    for L in open(f):
      m=re.match(r'(T k=\d \|\S+ \S+) f=(\d) tot=(\d+) mean=\S+ sd=\S+ nsup=(\d+) msup=(\S+) max=(\d+):(\d+):\S+ targ=(\S+):(\d+):\S+ (\S+):(\d+):\S+ (\S+):(\d+):',L)
      if not m: continue
      tot=int(m.group(3)); ntypes.add(m.group(1))
      if tot>=8 and int(m.group(7))>=0.8*tot:
        key=canon(m.group(1))
        tg=None
        for g,name in ((9,'G2'),(11,'G1'),(13,'53')):
          if int(m.group(g))>=0.8*tot: tg=name
        d[tg or 'other'].add(key)
  return d,ntypes
ps=[int(x) for x in sys.argv[1:]]
R={p:conc(p) for p in ps}
for p in ps: print(p,'types',len(R[p][1]),{k:len(v) for k,v in R[p][0].items()})
a,b=ps[0],ps[1]
for name in ('G2','G1','53','other'):
  i=R[a][0][name]&R[b][0][name]
  print(name,'common concentrated at both',a,b,':',len(i)); [print('  ',x) for x in list(i)[:10]]
