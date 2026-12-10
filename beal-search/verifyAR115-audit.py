"""Independent branch and t-shift replay of selected first-order logarithms."""
import json,sys
from ar115_local import p,N,xs,run,Bad

def calc(X,t,U,start):
    for i in range(start,1000,20):
        try:return run(X,i,N,t,U)['log']
        except Bad:pass
    raise RuntimeError('no unit-pivot path')
if __name__=='__main__':
    d=json.load(open(sys.argv[1] if len(sys.argv)>1 else '/tmp/ar115-offsets.json'));z=232407
    assert d['p']==p and int(d['order'])==N and len(d['rows'])==3924
    checks=[]
    for i in [0,1,2,300,301,302,1800,1801,1802,3921,3922,3923]:
        t,X,U,L,*_=d['rows'][i];a=3 if i%2 else 7
        shiftedU=U*pow(z,a,p)%p
        actual=calc(X,t,shiftedU,61)
        predicted=[L[j]*pow(z,a*(j+1),p)%p for j in range(5)]
        assert actual==predicted
        moved=calc(X,t+p,U,81)
        e=(1-4*X+2*X*X)%p
        tangent=[3*e*X*pow(11,-1,p)*pow((t+X)**2,-1,p)*pow(U,j-10,p)%p for j in range(5)]
        assert [(a-b)%p for a,b in zip(moved,L)]==[N*v%p for v in tangent]
        checks.append({'t':t,'X':X,'U':U,'a':a,'sigmaLog':actual,'shiftLog':moved})
    print(json.dumps({'status':'PASS','sigmaChecks':len(checks),'parameterShiftChecks':len(checks),'checks':checks},indent=2))
