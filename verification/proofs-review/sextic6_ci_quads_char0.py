# Char-0 check of the sextic quad blocks (AS1, AS2, Hesse): F4 = sum A_i B_i on 4 variables, CI (codim 2 in A^4),
# degrees <= 5, and the local support from the 4x4 block det Jac(A1,A2,B1,B2) (Villaflor: coeff of y^{5-a} != 0).
import cypari2, subprocess, re, json
pari=cypari2.Pari()
f=pari('f=subst(polcompositum(polcyclo(12),x^3-2,1)[1][1],x,w)')
z=pari('lift(nfroots(f, polcyclo(12,x))[1])'); r=pari('lift(nfroots(f, x^3-2)[1])')
c=pari('lift(nfroots(f, 3*x^2+1)[1])'); s=pari('lift(nfroots(f, x^3+1)[1])')
P=lambda e: '('+str(e).replace('w','t')+')'
z12,r3,cc,s3=P(z),P(r),P(c),P(s)
I=f'({z12})^3'
fpol=str(f).replace('w','t')
def quad(kind):
    y0,y1,y2,y3='y(0)','y(1)','y(2)','y(3)'
    if kind=='AS1':
        return [(f"{y0}^2-{r3}*{y1}*{y2}", None),(f"{y1}^3+{y2}^3-{I}*{y3}^3", f"{y1}^3+{y2}^3+{I}*{y3}^3")]
    if kind=='AS2':  # (y0,y3 | y1,y2)
        return [(f"{y0}*{y3}-{s3}*{y1}*{y2}", None),(f"{y0}^3+{y3}^3-{I}*({y1}^3+{y2}^3)", f"{y0}^3+{y3}^3+{I}*({y1}^3+{y2}^3)")]
    if kind=='H':
        return [(f"{y0}*{y1}*{y2}-{cc}*{y3}^3", f"3*({y0}*{y1}*{y2}+{cc}*{y3}^3)"),(f"{y0}^2+{y1}^2+{y2}^2", None)]
res={}
for kind in ['AS1','AS2','H']:
    eqs=quad(kind)
    A=[a for a,b in eqs]
    known=[(a,b) for a,b in eqs if b]
    unk=[a for a,b in eqs if not b][0]
    rest='+'.join(f"({a})*({b})" for a,b in known)
    s=f"""ring R=(0,t),(y(0..3)),dp; minpoly={fpol};
poly F=y(0)^6+y(1)^6+y(2)^6+y(3)^6;
poly G=F-({rest}); ideal Ju=std(ideal({unk})); poly Bu=division(G,ideal({unk}))[1][1,1]; poly rem=G-Bu*({unk});
"REM"; rem==0;
ideal J={','.join(A)}; "DIM"; dim(std(J));
"""
    Bs=[ (b if b else 'Bu') for a,b in eqs]
    s+=f"""matrix M=jacob(ideal({','.join(A)},{','.join(Bs)})); poly D=det(M);
"TERMS"; int k; for(k=1;k<=size(D);k++){{ string(leadexp(D[k])); }}
quit;"""
    o=subprocess.run(['Singular','-q'],input=s,capture_output=True,text=True,timeout=3000).stdout
    L=[l for l in o.split('\n') if l.strip()]
    rem=L[L.index('REM')+1]; dim=L[L.index('DIM')+1]
    exps=[tuple(int(x) for x in re.findall(r'-?\d+',l)) for l in L[L.index('TERMS')+1:]]
    sup=sorted({tuple(5-e for e in ex) for ex in exps if all(e<=4 for e in ex)})
    res[kind]=sup
    print(kind,'F=sumAB (remainder 0):',rem,'affine dim (CI iff 2):',dim,'local support',len(sup),sup,flush=True)
json.dump(res,open('/tmp/rv/q6/q6s_quads_char0.json','w'))
