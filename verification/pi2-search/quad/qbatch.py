import sys, os, subprocess, json
from qdrive import bseq, opinput
from qcands import squarefree
ops=sys.argv[1].split(','); ds=[d for d in range(2,int(sys.argv[2])+1) if squarefree(d)]
mode=sys.argv[3]  # 'count' or 'run'
os.makedirs('qout',exist_ok=True); tot=0
for op in ops:
    b,r=bseq(op)
    for d in ds:
        f=f'qout/{op}_{d}'
        if mode=='run' and os.path.exists(f+'.done'): continue
        inp=opinput(b,r,d,30,1e5)
        if mode=='count':
            p=subprocess.run(['/tmp/qlat_t','9','qnums.txt',f'qdens/{d}.txt'],input=inp,capture_output=True,text=True,env={'NOLLL':'1'})
            n=int(p.stderr.split()[-1]); tot+=n; print(op,d,n,flush=True)
        else:
            c1=subprocess.Popen(['./qlat','0.62','qnums.txt',f'qdens/{d}.txt'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,env={'EMIT':'1'})
            c2=subprocess.Popen(['python3','qlll.py','0.62'],stdin=c1.stdout,stdout=open(f+'.hits','w'),text=True)
            c1.stdin.write(inp); c1.stdin.close(); c2.wait(); c1.wait()
            open(f+'.done','w').write('')
print('total',tot)
