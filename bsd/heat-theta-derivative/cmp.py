import json,sys
from fact import leg
T={(r['p'],r['q']):r for r in json.load(open(sys.argv[1]))}
J={(r['p'],r['q']):r for r in json.load(open(sys.argv[2]))}
stats={'n':0,'val':0,'identI':0,'Vreal':0,'V=-j':0,'V=+j':0,'other':[],'jzero':0,'err':[]}
for k,t in T.items():
    if 'error' in t: stats['err'].append(k); continue
    p,q=k; j=J[k]; stats['n']+=1
    assert t['b']==j['b'] and t['g']==j['g'] and t['N']==j['N'] and t['Sq_modp']==j['S']
    stats['val']+= t['val0'] and t['vali']
    lhs=(-leg(34,q)*t['Sq_modp']*pow(t['N'],-1,p))%p   # -(34/q)S/N
    R=t['res']
    if p%4==1:
        V=R['P']['V']; Vb=R['Pbar']['V']    # conj residue at P of V = conj(res at Pbar) = Vb (in F_p)
        prod=V*Vb%p; real=(V==Vb); Vv=V
    else:
        V=tuple(R['P']['V']); prod=(V[0]*V[0]+V[1]*V[1])%p; real=(V[1]==0); Vv=V[0] if real else None
    stats['identI']+= (prod==lhs)
    stats['Vreal']+=real
    jj=j['j']
    if jj==0: stats['jzero']+=1
    if Vv is not None and Vv==(-jj)%p: stats['V=-j']+=1
    elif Vv is not None and Vv==jj%p: stats['V=+j']+=1
    else: stats['other'].append((p,q,V,jj))
print(json.dumps(stats))
