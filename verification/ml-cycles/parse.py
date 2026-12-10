import re
def parse(fn):
    out=[]
    for l in open(fn):
        if not l.startswith('T'): continue
        typ=l.split(' f=')[0][2:]
        f=int(re.search(r' f=(\d)',l).group(1)); tot=int(re.search(r'tot=(\d+)',l).group(1))
        mean=float(re.search(r'mean=([\d.]+)',l).group(1))
        ms=re.search(r'msup=([\d.]+)',l); msup=float(ms.group(1)) if ms else mean
        ns=re.search(r'nsup=(\d+)',l); nsup=int(ns.group(1)) if ns else 0
        m=re.search(r'max=(\d+):(\d+):([-\d.]+)',l); c0,h0,z=int(m.group(1)),int(m.group(2)),float(m.group(3))
        t=[(a,int(b),float(c)) for a,b,c in re.findall(r'(\S+):(\d+):([-\d.]+) ',l.split('targ=')[1])]
        out.append(dict(typ=typ,f=f,tot=tot,mean=mean,msup=msup,nsup=nsup,c0=c0,h0=h0,z=z,targ=t))
    return out
def special(r,p):
    if r['tot']<p//2: return False
    if r['f']==1: return r['h0']>=0.5*r['tot']
    return r['z']>6 and r['h0']>1.5*r['mean']
