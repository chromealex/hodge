# Mac runner: pool over (op,d) blocks, small d first; resumable (.done); hard deadline.
import os, sys, subprocess, time, glob
from multiprocessing import Pool
W=int(sys.argv[1]) if len(sys.argv)>1 else 18
DEAD=time.time()+float(sys.argv[2] if len(sys.argv)>2 else 5400)
os.makedirs('out',exist_ok=True)
def key(f):
    op,d=os.path.basename(f)[:-3].rsplit('_',1); return (int(d), op)
jobs=sorted(glob.glob('in/*.in'),key=key)
def work(f):
    if time.time()>DEAD: return None
    op,d=os.path.basename(f)[:-3].rsplit('_',1); o=f'out/{op}_{d}'
    if os.path.exists(o+'.done'): return o
    t=time.time()
    c1=subprocess.Popen(['./qlat','0.62','qnums2.txt',f'qdens2/{d}.txt'],stdin=open(f),stdout=subprocess.PIPE,env={**os.environ,'EMIT':'1'})
    c2=subprocess.Popen([sys.executable,'qlll.py','0.62'],stdin=c1.stdout,stdout=open(o+'.hits','w'))
    c1.stdout.close(); c2.wait(); c1.wait()
    open(o+'.done','w').write(f'{time.time()-t:.0f}\n'); return o
if __name__=='__main__':
    with Pool(W) as p:
        for i,r in enumerate(p.imap_unordered(work,jobs)):
            if r: print(i,r,flush=True)
    done=len(glob.glob('out/*.done')); print('done',done,'of',len(jobs))
    for h in glob.glob('out/*.hits'):
        s=open(h).read().strip()
        if s: print(h,s)
