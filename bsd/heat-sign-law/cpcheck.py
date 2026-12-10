"""c_p = (q/17) * V~_q / j_q from a dtheta batch log (or trows json) and jq rows. Usage: python3 cpcheck.py batch.log jrows.json"""
import sys, json, ast
def leg(a,p):
    a%=p
    return 0 if a==0 else (1 if pow(a,(p-1)//2,p)==1 else -1)
J={(r['p'],r['q']):r['j'] for r in json.load(open(sys.argv[2]))}
for line in open(sys.argv[1]):
    p,q,rest=line.split(' ',2); p,q=int(p),int(q); R=ast.literal_eval(rest)
    if p%4==1: V=R['P']['V']; real=(V==R['Pbar']['V'])
    else: V,im=R['P']['V']; real=(im==0)
    j=J[(p,q)]
    cp=leg(q,17)*V*pow(j,-1,p)%p if j%p else None
    print(p,q,'j=',j,'V=',V,'real' if real else 'NOT REAL','c_p=',cp if cp is None or cp<=p//2 else cp-p)
