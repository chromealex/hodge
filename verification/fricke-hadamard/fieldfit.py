import sys, subprocess
from sympy import legendre_symbol as leg, isprime
X=sys.argv[1]; sg=sys.argv[2] if len(sys.argv)>2 else '1'
out=subprocess.run(['python3','traces.py',X,'260',sg],capture_output=True,text=True).stdout
rows=[]
for line in out.splitlines():
    if 'twist' in line: continue
    p=int(line.split()[0]); tr=eval(line[line.index('['):line.index(']')+1]); rows.append((p,tr))
zero=[p for p,t in rows if t[0]==0 and t[1]==0]; nz=[p for p,t in rows if t!=[0,0]]
print(X,'primes',len(rows),'zero',zero[:12],'...')
for D in [-1,-2,-3,-5,-6,-7,-10,-11,-13,-14,-15,-21,-30,1,2,3,5,6]:
    ok=all((leg(D%p,p)==-1)==(p in zero) for p,_ in rows if D%p)
    if ok: print('  consistent with Q(sqrt(%d))'%D)
print('  sample', rows[:6])
