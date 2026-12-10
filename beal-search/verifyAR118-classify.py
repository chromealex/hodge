import json,sys,sympy as s
from sympy.polys.domains import QQ
from sympy.polys.rings import ring
X=s.real_root(5,3);E=QQ.algebraic_field(X);R,u=ring('u',E);xx=E.from_sympy(X)
def ec(a):return sum((E.convert(c)*xx**i for i,c in enumerate(a)),E.zero)
def classify(path,keys):
 d=json.load(open(path));patterns=[];rootset=set();supports=[]
 for r in d['normSquareSurvivors']:
  f=u**len(keys)+sum((ec(r[k])*u**(len(keys)-i-1) for i,k in enumerate(keys)),R.zero)
  _,fs=f.factor_list();assert any(m>1 for g,m in fs)
  roots=[]
  for g,m in fs:
   assert g.degree()==1
   z=-g.get((0,),E.zero);v=str(E.to_sympy(z));roots.append((v,m));rootset.add(v)
  patterns.append(roots)
 valid=[]
 for v in sorted(rootset):
  z=E.from_sympy(s.sympify(v));y2=(4*z**11/ec((1,-4,2))-1)/3;_,fs=(u*u-y2).factor_list()
  if all(g.degree()==1 for g,m in fs):valid.append(v)
 assert valid==['1']
 supports=[r for r in patterns if all(v in valid for v,m in r)]
 return {'degree':len(keys),'patterns':patterns,'roots':sorted(rootset),'validRoots':valid,'validSupports':supports}
q=classify(sys.argv[1],['a','b']);c=classify(sys.argv[2],['a','b','c'])
assert len(q['patterns'])==21 and q['validSupports']==[[('1',2)]]
assert len(c['patterns'])==6 and c['validSupports']==[]
print(json.dumps({'status':'PASS','quadratic':q,'cubic':c},indent=2))
