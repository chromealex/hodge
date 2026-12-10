# Collect target hits from logs: lines with a target count >= 1.5*mean, z>=3.5, mean>=20 (f=2 sweeping types)
import re,glob,sys
def rx_sd(l): return re.search(r'sd=([\d.]+)',l).group(1)
pat=sys.argv[1] if len(sys.argv)>1 else 'logs/*.txt'
hits=[]; ntypes=0; files=0; timeouts=[]
for fn in sorted(glob.glob(pat)):
    s=open(fn).read(); files+=1
    m=re.search(r'DONE types=(\d+)',s)
    if m: ntypes+=int(m.group(1))
    else: timeouts.append(fn)
    for l in s.splitlines():
        if not l.startswith('T'): continue
        mean=float(re.search(r'mean=([\d.]+)',l).group(1))
        for name,h,z in re.findall(r'(\S+):(\d+):(-?[\d.]+)',l.split('targ=')[1]):
            if mean>=20 and int(h)>=1.5*mean and float(z)>=3.5: hits.append(('SPIKE',fn,name,h,mean,l[:170]))
            sd=float(rx_sd(l))
            if mean>=50 and int(h)<0.35*mean and sd<0.3*mean: hits.append(('DIP',fn,name,h,mean,l[:170]))
print('files',files,'types',ntypes,'incomplete',len(timeouts))
for t in timeouts: print('  incomplete',t)
for h in hits: print(h)
