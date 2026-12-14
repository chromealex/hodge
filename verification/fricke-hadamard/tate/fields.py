# Exact Euler factors of V_{z*} for L*X (X=A,C,D,F) from a1 (rigorous F_p trace, desc.py) and a2 (F_{p^2} count, trVX.py);
# checks: |roots|=p^{3/2}; irreducible; factorisation over K_X; no root ratio is a root of unity; Q(pi_p) pairwise distinct.
import sys, ast, subprocess, cypari2
pari=cypari2.Pari()
K={'A':'y^2+2','C':'y^2+3','D':'y^2+1','F':'y^2+6'}
def desc(X):
    out=subprocess.run(['python3','desc.py',X,'62'],cwd='..',capture_output=True,text=True).stdout
    return {int(l.split()[0]):ast.literal_eval(l[l.index('['):l.index(']')+1])[0] for l in out.splitlines()}
for X in 'ACDF':
    D=desc(X); rows=[]
    for l in open(f'cp_{X}.txt'):
        p=int(l.split()[0]); a2=int(l.split()[1][3:])
        if p<17 or D.get(p,0)==0: continue
        a1=D[p]; e2=(a1*a1-a2)//2
        P=pari(f'x^4-({a1})*x^3+({e2})*x^2-{p**3}*({a1})*x+{p**6}')
        irr=bool(pari.polisirreducible(P))
        wb=all(abs(abs(complex(r))-p**1.5)<1e-6*p**1.5 for r in pari.polroots(P))
        nf=pari.nfinit(pari(K[X]))
        fk=[str(pari.poldegree(f)) for f in pari.nffactor(nf,P)[0]]
        R=pari(f'polresultant(subst({P},x,x*t), {P}, x)')  # poly in t whose roots are ratios
        cyc=[str(f) for f in pari.factor(R)[0] if pari.poliscyclo(f)]
        fld=str(pari.polredabs(P)) if irr else '-'
        disc=str(pari.nfdisc(pari.polredabs(P))) if irr else '-'
        rows.append((p,a1,e2,irr,wb,'+'.join(fk),cyc,fld,disc))
    print('==',X)
    for r in rows: print(*r, sep=' | ')
    ds=[r[8] for r in rows if r[3]]; print('distinct fields:',len(set(ds)),'of',len(ds))
