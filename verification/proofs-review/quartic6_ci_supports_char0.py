# Own char-0 computation (Singular over Q(zeta8)) of Villaflor supports of the 14 CI types of semiregularity/quartic6,
# plus checks: F = sum A_i B_i, Z = V(A) is a complete intersection of dim 3 in P^7, degrees <= 3.
import subprocess, re, json
X=lambda k: f"x({k})"
z="a"; I="a^2"; r="(a-a^3)"
def block(kind, vs):
    if kind=='L':
        i,j=vs; A=f"{X(i)}-{z}*{X(j)}"; return [(A, f"({X(i)}^3+{z}*{X(i)}^2*{X(j)}+{z}^2*{X(i)}*{X(j)}^2+{z}^3*{X(j)}^3)")]
    if kind=='Q':
        i,j=vs; return [(f"{X(i)}^2-{I}*{X(j)}^2", f"{X(i)}^2+{I}*{X(j)}^2")]
    if kind=='AS1':
        y0,y1,y2,y3=vs
        return [(f"{X(y0)}^2-{r}*{X(y1)}*{X(y2)}", f"{X(y0)}^2+{r}*{X(y1)}*{X(y2)}"),
                (f"{X(y1)}^2+{X(y2)}^2-{I}*{X(y3)}^2", f"{X(y1)}^2+{X(y2)}^2+{I}*{X(y3)}^2")]
    if kind=='AS2':
        y0,y3,y1,y2=vs
        return [(f"{X(y0)}*{X(y3)}-{I}*{X(y1)}*{X(y2)}", f"-2*({X(y0)}*{X(y3)}+{I}*{X(y1)}*{X(y2)})"),
                (f"{X(y0)}^2+{X(y3)}^2-{I}*({X(y1)}^2+{X(y2)}^2)", f"{X(y0)}^2+{X(y3)}^2+{I}*({X(y1)}^2+{X(y2)}^2)")]
reps={
 'LLLL':[('L',(0,1)),('L',(2,3)),('L',(4,5)),('L',(6,7))],
 'LLLQ':[('L',(0,1)),('L',(2,3)),('L',(4,5)),('Q',(6,7))],
 'LLQQ':[('L',(0,1)),('L',(2,3)),('Q',(4,5)),('Q',(6,7))],
 'LQQQ':[('L',(0,1)),('Q',(2,3)),('Q',(4,5)),('Q',(6,7))],
 'QQQQ':[('Q',(0,1)),('Q',(2,3)),('Q',(4,5)),('Q',(6,7))],
 'AS1+LL':[('AS1',(0,1,2,3)),('L',(4,5)),('L',(6,7))],
 'AS1+LQ':[('AS1',(0,1,2,3)),('L',(4,5)),('Q',(6,7))],
 'AS1+QQ':[('AS1',(0,1,2,3)),('Q',(4,5)),('Q',(6,7))],
 'AS2+LL':[('AS2',(0,3,1,2)),('L',(4,5)),('L',(6,7))],
 'AS2+LQ':[('AS2',(0,3,1,2)),('L',(4,5)),('Q',(6,7))],
 'AS2+QQ':[('AS2',(0,3,1,2)),('Q',(4,5)),('Q',(6,7))],
 'AS1+AS1':[('AS1',(0,1,2,3)),('AS1',(4,5,6,7))],
 'AS1+AS2':[('AS1',(0,1,2,3)),('AS2',(4,7,5,6))],
 'AS2+AS2':[('AS2',(0,3,1,2)),('AS2',(4,7,5,6))]}
out={}
for name,des in reps.items():
    eqs=[e for k,v in des for e in block(k,v)]
    As=','.join(a for a,b in eqs); Bs=','.join(b for a,b in eqs)
    chk='+'.join(f"({a})*({b})" for a,b in eqs)
    s=f"""ring R=(0,a),(x(0..7)),dp; minpoly=a^4+1;
poly F=0; int i; for(i=0;i<=7;i++){{F=F+x(i)^4;}}
"CHK"; F-({chk})==0;
ideal J={As}; "DIM"; dim(std(J)); "MAXDEG"; int md=0; for(i=1;i<=size(J);i++){{ if(deg(J[i])>md){{md=deg(J[i]);}} }} md;
matrix M=jacob(ideal({As},{Bs})); poly D=det(M);
"TERMS"; int k; for (k=1;k<=size(D);k++) {{ string(leadexp(D[k])); }}
quit;"""
    o=subprocess.run(['Singular','-q'],input=s,capture_output=True,text=True).stdout
    lines=[l for l in o.split('\n') if l.strip()]
    chk_ok=lines[lines.index('CHK')+1]=='1'; dim=int(lines[lines.index('DIM')+1]); md=int(lines[lines.index('MAXDEG')+1])
    exps=[tuple(int(t) for t in re.findall(r'-?\d+',l)) for l in lines[lines.index('TERMS')+1:]]
    sup=sorted({tuple(3-e for e in ex) for ex in exps if all(e<=2 for e in ex)})
    out[name]=sup
    print(name,'F=sumAB',chk_ok,'affine dim',dim,'(CI iff 4)','max deg A',md,'support',len(sup),'all (2,2)-type',all(sum(a)==16 for a in sup),flush=True)
json.dump(out,open('/tmp/rv/q6/q6_supports_char0.json','w'))
