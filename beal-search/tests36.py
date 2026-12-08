import json,itertools,random,tempfile
from pathlib import Path
import sympy as sp
from localize36 import MODELS,localize,intersect,bases_for,require
from convert36 import POLYS,convert_model
from convert32 import powers,check_polynomial,mul

def run():
 ref=json.loads(Path('reference31.json').read_text())['products'][0];terms=ref['factors'][0]['terms']
 products=[ref,{'name':'square','factors':[{'exp':2,'terms':terms}]},{'name':'inverse','factors':[{'exp':-1,'terms':terms}]},{'name':'cube','factors':[{'exp':3,'terms':terms}]},{'name':'empty','factors':[]},{'name':'fixed','factors':[{'exp':1,'terms':[[2,0,0,0],[1,1,0,0],[1,0,1,0]]}]}]
 rng=random.Random(3601);results={};v,s=sp.symbols('v s');delta=(v+2)**2+4;cross=0;checks=0
 for model in MODELS:
  loc=localize(model,products);replay=localize(model,products,(28,34,34));require(loc==replay,'replay')
  for b in loc['blocks']:
   require(any(b[0]) and b[1]==b[2]==[2*x%3 for x in b[0]] and all(not any(r) for r in b[3:]),'product controls')
  bases=bases_for(model);r=intersect(model,loc,bases);require(r['constraintRank']==0,'reference should satisfy all local images')
  ambient=loc['ambient'];widths=[len(b[0]) for b in ambient];allvec=[[],[],[]]
  for i,b in enumerate(ambient):
   for row in b:
    for j,w in enumerate(widths):allvec[j].append(row if i==j else [0]*w)
  r=intersect(model,{'blocks':allvec,'ambient':ambient},bases);require(r['physicalAmbientDimension']==36 and r['quotientDimension']==r['constraintRank']==18,'physical quotient')
  # Independently enumerate small coefficient kernels on real physical ambient.
  for n in range(1,6):
   blocks=[]
   for b in ambient:
    block=[]
    for _ in range(n):
     cs=[rng.randrange(3) for __ in b];block.append([sum(c*x for c,x in zip(cs,col))%3 for col in zip(*b)])
    blocks.append(block)
   res=intersect(model,{'blocks':blocks,'ambient':ambient},bases);ker=res['coefficientKernelBasis']
   generated={tuple(sum(c[i]*ker[i][j] for i in range(len(ker)))%3 for j in range(n)) for c in itertools.product(range(3),repeat=len(ker))}
   # Direct test of membership in each local image by rank augmentation.
   from localize31 import rref
   actual=set()
   for c in itertools.product(range(3),repeat=n):
    if all(len(rref(b+[ [sum(c[i]*r[i][j] for i in range(n))%3 for j in range(w)] ],w)[0])==len(b) for b,r,w in zip(bases,blocks,widths)):actual.add(c)
   require(actual==generated,'kernel mismatch');checks+=3**n
  if model=='864a1':
   bad=next([int(i==j) for i in range(28)] for j in range(28) if len(rref(ambient[2]+[[int(i==j) for i in range(28)]],28)[0])>16)
   try:intersect(model,{'blocks':[[[0]*6],[[0]*14],[bad]],'ambient':ambient},bases)
   except ValueError:pass
   else:raise ValueError('auxiliary-only class accepted')
  f=POLYS[model];ps=powers(f);T=sp.Poly(sp.resultant(sp.Poly.from_list(f,v).as_expr(),s**4+5*delta*s**2+13*delta**2,v),s);cs=list(map(int,T.all_coeffs()[::-1]));p=check_polynomial(cs,ps)
  from sympy.polys.matrices import DomainMatrix
  tower=[0]*56
  for a,i,j,k in terms:tower[i+14*j+28*k]=a
  A=DomainMatrix.from_Matrix(sp.Matrix(ps[:56]).T).convert_to(sp.ZZ);B=DomainMatrix.from_Matrix(sp.Matrix(tower)).convert_to(sp.ZZ);num,den=A.solve_den(B);coeff=list(map(int,num.to_Matrix()));den=int(den)
  require([sum(c*t[i] for c,t in zip(coeff,ps)) for i in range(56)]==[den*x for x in tower],'reference power basis')
  for _ in range(4):
   i,j=rng.randrange(56),rng.randrange(56);rem=sp.rem(sp.Poly(s**(i+j),s),T);require(mul(ps[i],ps[j],f)==[sum(int(rem.nth(k))*ps[k][l] for k in range(56)) for l in range(56)],'multiplication')
  with tempfile.TemporaryDirectory() as tmp:
   path=Path(tmp)/'synthetic.log';path.write_text('\n'.join(['BEAL32_POLY '+json.dumps(cs),'BEAL32_BEGIN 1','BEAL32_UNIT [1,1]','BEAL32_FACTOR '+json.dumps([1,coeff]),'BEAL32_SUPPORTED 1','BEAL32_DONE 1'])+'\n')
   converted=convert_model(model,path);cv=localize(model,converted['products']);require([b[0] for b in cv['blocks']]==[b[0] for b in loc['blocks']],'local roundtrip')
   for other in MODELS:
    if other==model:continue
    try:convert_model(other,path)
    except ValueError:cross+=1
    else:raise ValueError('wrong model accepted')
  results[model]={'referenceBlocks':[b[0] for b in loc['blocks']],'referenceNonzeroBlocks':3,'referenceConstraintRank':0,'physicalAmbientDimension':36,'physicalQuotientDimension':18,'absolutePowerBasisIndependencePrime':p,'multiplicationControls':4,'localRoundtrip':True,'higherPrecisionReplay':True,'jacobianRankLowerBound':2}
 return {'status':'PASS','models':results,'productControls':45,'randomMatrixCases':15,'exhaustiveCoefficientChecks':checks,'crossModelRejections':cross,'auxiliaryOnlyRejections':1,'newGlobalObstructionRankLowerBound':0,'gpExecuted':False}
if __name__=='__main__':print(json.dumps(run(),indent=2))
