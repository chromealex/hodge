import json,re,math,sys
d=json.load(open('../bloch-kato-5-3/aP.json'))
W={}
for k,rr,p,(x,y),n in d:
    W[(p,rr)]=(x,y)
s19=math.sqrt(19)
rows=[]
for f in sys.argv[1:]:
    for L in open(f):
        L=L.strip().strip('[]').split(',')
        n,p=int(L[0]),int(L[1]); g=L[2].strip(); lam=float(L[3].replace(' E','E'))
        rows.append((n,p,g,lam))
out=[]
for n,p,g,lam in rows:
    if n==p*p and n!=p:
        if (p,None) not in W: out.append((p,'?',lam,None)); continue
        x,y=W[(p,None)]; vals=[-x]  # inert a_P = -INERT
        key=(p,'inert')
    else:
        m=re.match(r'(-?\d*)\*?y ?([+-]) ?(\d+)',g.replace(' ',''))
        gg=g.replace(' ','')
        # parse a*y+b
        mm=re.match(r'^(-?\d*)\*?y([+-]\d+)$',gg)
        if mm:
            a=mm.group(1); a=1 if a in('','+') else (-1 if a=='-' else int(a)); b=int(mm.group(2))
        else:
            mm=re.match(r'^(-?\d*)\*?y$',gg); a=int(mm.group(1) or 1); b=0
        # sqrt19 = -b/a mod p
        rr=(-b*pow(a,-1,p))%p
        if (p,rr) not in W:
            out.append((p,'norr',lam,None)); continue
        x,y=W[(p,rr)]; vals=[x+y*s19,x-y*s19]
    out.append((n,p,g,lam,vals))
for o in out: print(o, [round(lam/v,6) if v else None for v in o[4]] if len(o)==5 else '')
print('SIGNS')
S=[]
for o in out:
    if len(o)<5: continue
    n,p,g,lam,vals=o; s=round(lam/vals[0]); 
    if abs(lam-s*vals[0])>1e-6: s=0
    S.append((p,g,s)); 
print(S)
json.dump(S,open('signs.json','w'))
