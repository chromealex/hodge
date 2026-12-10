import itertools, subprocess, sys, os, time
from multiprocessing import Pool
FAMS = {
 'G12': ("1,1,1|1,1,1,1", "-1/48,-27/16,16/27"),
 'G1':  ("1,1|1,1,1,1,1", "-3125/256"),
 'G7':  ("1,1|4,1,1,1,1", "1/2401"),
 'G14': ("3,1|2,1,1,1,1", "-1/1024"),
 'G10': ("1,1|1,1|1,1,1,1", "1/16"),
 'G9':  ("1,1|1,1|1,1|1,1,1", "27/64,-27"),
 'G3':  ("1,1|1,1|1,1|1,1|1,1", "-1/4,-4,-1/1024,-1024,-1"),
}
def jobs(fams, Dmax, ks, p):
    out=[]
    for f in fams:
        spec,t=FAMS[f]; blocks=spec.split('|'); nb=len(blocks)
        seen=set()
        for degs in itertools.product(range(1,Dmax+1),repeat=nb):
            # identical blocks: sort degrees within identical-spec groups
            key=tuple(sorted(zip(blocks,degs)))
            if key in seen: continue
            seen.add(key)
            if any(len(b.split(','))>=5 and d>4 for b,d in zip(blocks,degs)): continue
            spec2='|'.join(b for b,d in key); degs2=','.join(str(d) for b,d in key)
            for k in ks: out.append((f,spec2,degs2,k,p,t))
    return out
def run(j):
    f,spec,degs,k,p,t=j
    fn='logs/%s_%s_k%d_p%d.txt'%(f,degs.replace(',',''),k,p)
    if os.path.exists(fn) and 'DONE' in open(fn).read(): return fn,'cached'
    t0=time.time()
    try:
        r=subprocess.run(['./bt_scan',spec,degs,str(k),str(p),'0','1',t,'1'],capture_output=True,text=True,timeout=int(os.environ.get('TMO','1500')))
        open(fn,'w').write(r.stdout+r.stderr)
        return fn,'%.0fs'%(time.time()-t0)
    except subprocess.TimeoutExpired as e:
        open(fn,'w').write((e.stdout or b'').decode() if isinstance(e.stdout,bytes) else (e.stdout or '')+'\nTIMEOUT\n')
        return fn,'TIMEOUT'
if __name__=='__main__':
    fams=sys.argv[1].split(','); Dmax=int(sys.argv[2]); ks=[int(x) for x in sys.argv[3].split(',')]; p=int(sys.argv[4])
    J=jobs(fams,Dmax,ks,p); print(len(J),'jobs',flush=True)
    with Pool(4) as P:
        for fn,st in P.imap_unordered(run,J): print(fn,st,flush=True)
