import json, dp
rows=json.load(open('daley_rows.json'))
ext=[(2,1133058,1133110,1795882)]  # Reichelt row 21 -> needs exact Bnext check below
ch=dp.Chain([*rows.values()])
cf=dp.convergents(70)
for m in (130,132,134,136,138):
    res=[]
    for n in range(36,70):
        a,p,q=cf[n]
        K,how=dp.interval_bound(ch,m,p,q)
        res.append((round(float(K/q),3),n))
    res.sort(reverse=True)
    print(m,res[:5],flush=True)
