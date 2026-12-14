# Frobenius fields Q(pi_p) of V_{z*} for L*X from operator Frobenius output euler_<id>.txt
import sys,re,cypari2; pari=cypari2.Pari()
for f in sys.argv[1:]:
    out=[]
    for l in open(f):
        if not re.match(r'^\d+ \d+ \(',l): continue
        p=int(l.split()[0]); c=eval(l[l.index('('):l.index(')')+1])
        P=f'x^4+({c[0]})*x^3+({c[1]})*x^2+({c[2]})*x+{c[3]}'
        F=pari(f'factor({P})')
        if int(pari(f'#factor({P})[,1]'))==1 and int(pari(f'factor({P})[1,2]'))==1:
            out.append((p,str(pari(f'polredabs({P})')),int(pari(f'nfdisc({P})'))))
        else: out.append((p,'reducible',0))
    fl=[o[1] for o in out if o[1]!='reducible']
    print(f, 'irreducible at',len(fl),'primes; distinct fields',len(set(fl)))
    for o in out: print('  ',o)
