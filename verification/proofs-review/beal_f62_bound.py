# Check F62 (B): for every n, the best subset (n largest gaps) satisfies g/ell <= 3(1+log R0), and the sharper g <= 1+(1+log R0)/lambda.
from math import comb, log
worst=0
for m in range(2,6):
    for ell in [2,3,5,7,11,13]:
        D=(m+1)*ell; gaps=sorted([D-k for k in range(D) for _ in range(comb(k+m-1,m-1))],reverse=True)
        Nf=len(gaps); assert Nf==comb(D+m-1,m)
        lam=m/(D+m-1); s=0
        for n in range(1,Nf+1):
            s+=gaps[n-1]; g=s/n; R0=Nf/n
            assert g<=1+(1+log(R0))/lam+1e-9 and g/ell<=3*(1+log(R0))+1e-9
            worst=max(worst,(g/ell)/(3*(1+log(R0))))
print('F62 (B) holds; max ratio to bound =',round(worst,3))
