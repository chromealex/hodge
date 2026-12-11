import re,glob,sys,collections
p=int(sys.argv[1])
res=collections.Counter(); hits=[]
for f in glob.glob(f'/home/user/work/odd/{sys.argv[2]}_p{p}_s*.txt'):
  for L in open(f):
    m=re.match(r'T k=\d \|(\S+ \S+) f=(\d) tot=(\d+) mean=\S+ sd=\S+ nsup=(\d+) msup=(\S+) max=(\d+):(\d+):\S+ targ=(\S+):(\d+):\S+ (\S+):(\d+):\S+ (\S+):(\d+):',L)
    if not m: continue
    tot=int(m.group(3)); nsup=int(m.group(4))
    if tot>=8 and int(m.group(7))>=0.8*tot:
      res['conc']+=1
      for g,name in ((9,'G2'),(11,'G1'),(13,'53')):
        if int(m.group(g))>=0.8*tot: res[name]+=1; hits.append((name,m.group(1),tot))
print(p,dict(res)); [print(h) for h in hits[:30]]
