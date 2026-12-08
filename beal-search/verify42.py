"""Independent exact reconstruction from canonical tower-basis certificates."""
import argparse,json,math,hashlib,time
from pathlib import Path
import sympy as sp
import numpy as np
from convert32 import mul
from convert36 import POLYS
from order42 import N,require,matmul,compact,trace_disc,multiplier

def verify(order,base):
 f=POLYS[order['name']];d=order['basisDenominator'];B=sp.Matrix([[int(x) for x in r] for r in order['basisNumeratorRows']]);Bi=B.inv()
 bd=math.lcm(*(int(x.q) for x in Bi));adj=np.array((bd*Bi).tolist(),dtype=object);columns=[list(map(int,B[:,i])) for i in range(N)]
 C=np.zeros((N,N,N),dtype=object);checks=0
 # Product in the original power tower, not the saturation tensor.
 for i in range(N):
  for j in range(i,N):
   t=np.array(mul(columns[i],columns[j],f),dtype=object)
   z=matmul(adj,t.reshape(-1,1)).ravel();require(not any(x%(d*bd) for x in z),'basis not closed under multiplication')
   C[i,j]=C[j,i]=z//(d*bd);checks+=1
 onevec=sp.zeros(N,1);onevec[0]=1;one0=d*Bi*onevec;require(all(x.q==1 for x in one0),'identity membership');one=np.array(list(map(int,one0)),dtype=object)
 require(np.array_equal(matmul(one.reshape(1,-1),C.reshape(N,-1)).reshape(N,N),np.eye(N,dtype=np.int64)),'identity law')
 C=compact(C);D=abs(trace_disc(C));require(D==int(order['maximalDiscriminant'])==2**84*3**60*13**54,'discriminant')
 # Index of initial tower order in certified final lattice, from determinant.
 H=sp.zeros(N);K=sp.Matrix(base['basis_numerator_rows'])/base['basis_columns_denominator']
 for i in range(4):H[14*i:14*i+14,14*i:14*i+14]=K
 T=d*Bi*H;require(all(x.q==1 for x in T),'initial order not contained')
 ix=int(abs(T.det()));require(ix==int(order['orderIndex']),'order index')
 ranks=[]
 for p in (2,3,13):
  k,_,rad,rank=multiplier(C,one,p);require(not len(k) and rank==56,'nonmaximal local multiplier ring')
  ranks.append({'prime':p,'nilradicalDimension':rad,'multiplierRank':rank})
 return {'name':order['name'],'basisDenominator':d,'orderIndex':str(ix),'discriminant':str(D),'directTowerProductChecks':checks,'localMaximality':ranks}

if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--orders',type=Path,required=True);p.add_argument('--folder',type=Path,required=True);p.add_argument('--out',type=Path,required=True);a=p.parse_args()
 bases=json.loads(a.orders.read_text())['models'];result=[]
 for base in bases:
  path=a.folder/('order-'+base['name'][-2:]+'.json');order=json.loads(path.read_text());r=verify(order,base);r['certificateSha256']=hashlib.sha256(path.read_bytes()).hexdigest();r['steps']=order['steps'];r['initialDiscriminant']=order['initialDiscriminant'];result.append(r);print(r['name'],r['directTowerProductChecks'],r['orderIndex'],flush=True)
 a.out.write_text(json.dumps({'status':'PASS','models':result,'totalDirectTowerProductChecks':sum(r['directTowerProductChecks'] for r in result),'classGroupComputed':False,'newObstructionRank':0},indent=2)+'\n')
