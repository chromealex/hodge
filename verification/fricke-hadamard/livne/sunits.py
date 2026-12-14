# Gal(K_S/F) for F=Q(zeta12), S={2,3}: generators of O_S^*/squares and Frobenius vectors of degree-1 primes.
import cypari2; pari=cypari2.Pari(); pari.allocatemem(2*10**9)
pari('K=bnfinit(y^4-y^2+1,1); S=concat(idealprimedec(K,2),idealprimedec(K,3)); U=bnfsunit(K,S)')
print('primes above 2,3:', pari('#idealprimedec(K,2)'), pari('#idealprimedec(K,3)'), 'class number', pari('K.no'))
# S-units: torsion generator, fundamental units, S-unit generators
gens = ['K.tu[2]'] + [f'K.fu[{i}]' for i in range(1,int(pari('#K.fu'))+1)] + [f'U[1][{i}]' for i in range(1,int(pari('#U[1]'))+1)]
print('generators', [str(pari(f'lift({g})')) for g in gens])
import sympy
def vec(p,j):
    pari(f'P=idealprimedec(K,{p})[{j}]')
    v=[]
    for g in gens:
        # quadratic residue symbol of g mod P (P of degree 1, residue field F_p)
        r=pari(f'nfeltpowmodpr(K, nfmodprinit(K,P), {g}, ({p}-1)/2)') if False else None
        m=int(pari(f'my(pr=nfmodprinit(K,P)); nfmodpr(K,{g},pr).pol'))
        v.append(0 if pow(m,(p-1)//2,p)==1 else 1)
    return tuple(v)
cover={}
for p in sympy.primerange(5,int(__import__("sys").argv[1])):
    if p%12!=1: continue
    for j in range(1,5):
        v=vec(p,j)
        cover.setdefault(v,[]).append((p,j))
print('classes covered', len(cover), 'of', 2**len(gens))
for v in sorted(cover): print(v, cover[v][:3])
