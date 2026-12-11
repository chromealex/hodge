import cypari2, pickle, sys
sys.argv=['x']; import os
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
src=open('/home/user/hodge/verification/proofs-review/beal_ar147_modsieve.py').read()
exec(src[src.index('def allowed('):src.index('t0 = time.time()')].replace('D**s','5**s').replace('{D}','5').replace('{EPS}','1-4*x+2*x^2'))
PR=[7,13,17,19,23,67,89,199,263,1123]
ALW={(l,j,s):allowed(l,j,s) for l in PR for j in (4,10) for s in (1,2)}
data=pickle.load(open('/tmp/ar/coef10800.pkl','rb'))
surv={4:[],10:[]}
for k,(P,row,_a1) in enumerate(data):
    P=pari(P); deg=int(pari.poldegree(P))
    vals=[pari(r) for r in row]
    if deg==1:
        prs=[None]
    else:
        nf=pari.nfinit(P); prs=list(pari.idealprimedec(nf,11))
    for j in (4,10):
        alive_any=False
        for pr in prs:
            if deg>1:
                mp=pari.nfmodprinit(nf,pr); tab=[pari.nfmodpr(nf,c,mp) for c in range(11)]
                res=[]
                for v in vals:
                    w=pari.lift(v) if pari.type(v)=='t_POLMOD' else v
                    red=pari.nfmodpr(nf,w,mp); res.append(next((c for c in range(11) if red==tab[c]),None))
            else:
                res=[int(v)%11 for v in vals]
            for s in (1,2):
                if all(r is not None and r in ALW[(l,j,s)] for l,r in zip(PR,res)): alive_any=True
        if alive_any: surv[j].append((k,deg, [str(v) for v in vals[:3]] if deg==1 else P))
print('orbits',len(data),'degree sum',sum(int(pari.poldegree(pari(P))) for P,_,__ in data))
print('survivors j=4:',surv[4]); print('survivors j=10:',surv[10])
