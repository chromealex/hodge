import re,glob,statistics as st
def load(f):
  d={}
  for L in open(f):
    m=re.match(r'T k=(\d) \|q=(\S+) b=(\S+) f=(\d) tot=(\d+) mean=(\S+) sd=(\S+) .*msup=(\S+) .*targ=(\S+):(\d+):\S+ (\S+):(\d+):\S+ (\S+):(\d+):',L)
    if not m: continue
    if int(m.group(4))<2: continue
    mean=float(m.group(6)); sd=float(m.group(7))
    if mean<20: continue
    d[(m.group(2),m.group(3))]=[(int(m.group(g))-mean)/max(sd,1e-9) for g in (10,12,14)]
  return d
sets=[('D4k4',[101,109],[103,107],'/tmp/mllogs/v2/g13_D4_k4_p%d.txt'),('D5k4',[101,109],[103,107],'/tmp/mllogs/v2/g13_D5_k4_p%d.txt'),
      ('D6k4',[101,109],[103,107],'/tmp/mllogs/v2/g13_D6_k4_p%d.txt'),('D7k4',[101,109],[103,107],'/tmp/mllogs/v2/g13_D7_k4_p%d.txt'),
      ('D5k5',[61,71],[67,73],'/tmp/mllogs/v2/g13_D5_k5_p%d.txt')]
for name,sp,ine,pat in sets:
  P={p:load(pat%p) for p in sp+ine}
  com=set.intersection(*[set(P[p]) for p in sp+ine])
  for ti,tn in ((1,'G2'),(0,'G1'),(2,'5/3')):
    sc=[]
    for k in com:
      s=min(P[p][k][ti] for p in sp); i=max(P[p][k][ti] for p in ine)
      sc.append((s-i,s,i,[round(P[p][k][ti],1) for p in sp+ine],k))
    sc.sort(reverse=True)
    print(name,tn,'n=',len(com),'top:',sc[0][:4],sc[0][4][1][:40],'| 2nd',round(sc[1][0],2))
