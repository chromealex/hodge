# compare e2 (F_{p^2}-count) with operator p-adic Frobenius Euler factors euler_900k.txt (9001=A,9003=C,9004=D,9006=F)
import re
M={'A':'9001','C':'9003','D':'9004','F':'9006'}
for X,k in M.items():
    op={}
    for l in open(f'euler_{k}.txt'):
        m=re.match(r'(\d+) \d+ \((-?\d+), (-?\d+), (-?\d+), (\d+)\)',l)
        if m: op[int(m[1])]=(int(m[2]),int(m[3]))
    ok=bad=0
    for l in open(f'tate/FIELDS.txt'):
        pass
    cur=None
    for l in open('tate/FIELDS.txt'):
        if l.startswith('=='): cur=l.split()[1]; continue
        if cur!=X or '|' not in l: continue
        p,a1,e2=[int(x) for x in l.split('|')[:3]]
        if p in op:
            # operator convention x^4 + c1 x^3 + c2 x^2 ...: c1=-a1 up to twist sign, c2=e2
            if op[p][1]==e2 and abs(op[p][0])==abs(a1): ok+=1
            else: bad+=1; print(X,p,op[p],a1,e2)
    print(X,'match',ok,'mismatch',bad)
