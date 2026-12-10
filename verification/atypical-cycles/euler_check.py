import cypari2,sys
pari=cypari2.Pari()
def check(al,z,primes=(7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97)):
    H=pari('hgminit(%s,[0,0,0,0,0])'%al); out=[]
    for p in primes:
        try: f=pari('hgmeulerfactor(%s,1/(%s),%d)'%(H,z,p))
        except Exception: out.append((p,'-')); continue
        c=[int(x) for x in pari.Vecrev(f)]
        cnt=0
        for s in (1,-1):
            r=s*p*p
            # divide by (1 - r x) repeatedly
            while True:
                # synthetic division of poly c (ascending) by (1 - r x)
                q=[];rem=c[0]; q.append(rem)
                ok=True; cur=c[:]
                # c(x) = (1-rx) q(x): q0=c0, q_i = c_i + r q_{i-1}, need last c_n + ... = 0
                qq=[cur[0]]
                for i in range(1,len(cur)-1): qq.append(cur[i]+r*qq[-1])
                if len(cur)>1 and cur[-1]+r*qq[-1]==0 and len(cur)>1:
                    c=qq; cnt+=1
                else: break
        out.append((p,cnt))
    return out
if __name__=='__main__':
    r=check(sys.argv[1],sys.argv[2]); print(sys.argv[2],' '.join('%d:%s'%x for x in r), ' #>=3:',sum(1 for x in r if x[1]!='-' and x[1]>=3))
