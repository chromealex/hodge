"""Finite check (witnesses robust to the sign of the degenerate-fibre correction, input E): every nontrivial quadratic character mu of G_K, K=Q(sqrt19), unramified outside
S={2,3,5,7,19,inf}, has a split prime P with mu(Frob_P)=-1 and Tr(Frob_P | U_x0) != 0.
Data: ../common-conjectures/u_split_3000.json  (p -> [u, AA], |Tr U_x0(Frob_P)| = |u| for both P|p)."""
import json, itertools, cypari2
P=cypari2.Pari()
d=json.load(open('../common-conjectures/u_split_3000.json'))
bnf=P('bnf=bnfinit(y^2-19,1)')
P('S=concat([idealprimedec(bnf,q) | q<-[2,3,5,7,19]])')
P('su=bnfsunit(bnf,S)')
gens=list(P('concat(apply(x->nfbasistoalg(bnf,x),su[1]), concat([-1], bnf.fu))'))  # S-units, -1, fundamental unit
gens=[P(f'lift({g})') for g in gens]
print('generators', [str(g) for g in gens], 'count', len(gens))
def leg(delta, p, s):
    v=int(P(f'lift(subst(({delta}),y,Mod({s},{p})))'))
    return int(P(f'kronecker({v},{p})'))
def robust(p,ss):
    # Tr(U|Frob_P) = chi_beta(P)*u ; with the other sign of the degenerate correction it would be Tr + 2c
    c=(int(P(f'kronecker(-1,{p})'))+int(P(f'kronecker(-3,{p})')))*(p+1)
    cb=int(P(f'kronecker(lift(subst(19+4*y,y,Mod({ss},{p}))),{p})'))
    tr=cb*d[str(p)][0]
    return tr!=0 and tr+2*c!=0
primes=sorted(int(p) for p in d if d[p][0]!=0)
bad=[]
n=len(gens)
for mask in range(1,1<<n):
    delta=P('1')
    for i in range(n):
        if mask>>i&1: delta=P(f'lift(Mod(({delta})*({gens[i]}),y^2-19))')
    found=None
    for p in primes:
        s=int(P(f'lift(sqrt(Mod(19,{p})))'))
        for ss in (s,p-s):
            if leg(delta,p,ss)==-1 and robust(p,ss): found=(p,ss); break
        if found: break
    if not found: bad.append(str(delta))
print('nontrivial characters:', (1<<n)-1, ' without witness:', bad)
