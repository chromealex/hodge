# R2/R3 checks for the leading-term lemmas (regions B: near P0, C: near infinity, A: z in 3Z3)
exec(open('lat3.py').read())
print('forms order', forms)
# Lambda contains 3^9 Z^20 (scaled coords)?
print('3^9*Bm^-1 integral (Lambda ⊇ 3^9 Z^20):', all(x.denominator() % 3 != 0 for x in (3**9*Bi).list()))
print('3^8*Bm^-1 integral ?:', all(x.denominator() % 3 != 0 for x in (3**8*Bi).list()))
rhoS = (Sc*rho).row_space()
def analyse_beta(beta, name):
    # beta: 20-vector of scaled (x3^E) twisted log coefficients (rational), phi*beta computed via zeta action
    b = vector(QQ, beta)
    c = b*Bi                       # coordinates in Lambda basis
    inL = all(x.denominator() % 3 != 0 for x in c)
    phib = b - vector(QQ, zmul(list(b)))   # (1-zeta)*beta in twisted coords
    cp = phib*Bi
    inL2 = all(x.denominator() % 3 != 0 for x in cp)
    print(name, ' beta in Lambda:', inL, '  phi*beta in Lambda:', inL2)
    if inL2:
        cpz = vector(ZZ, [ZZ(x.numerator()*inverse_mod(x.denominator(), 3**60)) for x in cp])
        cl = cls(cpz)
        print('   class of phi*beta in Lambda/phi:', cl, ' zero?', cl==0, '  in rho(ImS)?', cl in rhoS, '  in rho(piGamma)?', cl in (Gc*rho).row_space())
S7 = 3**E
# region B (near P0, z=-1+t): beta_1 = (3/11)*(-1)^j for each form (value in Q3 -> pair (c,0))
bB = []
for (i,j) in forms:
    c = S7*QQ(3)/11*(-1)**j
    if j==1: bB += [c - 0, 0]
    else: bB += [c, 0]
analyse_beta(bB, 'Region B (P0):')
# region C (near infinity): beta = -3 at form (6,2), 0 elsewhere
bC = []
for (i,j) in forms:
    c = -3*S7 if (i,j)==(6,2) else 0
    bC += [c, 0]
analyse_beta(bC, 'Region C (inf):')
# region A: delta(W1 - inf) in ImS ?
tW1 = Tt[0]
print('Region A: delta(W1-inf) in ImS?', coords12(tW1) in SS, '  in My:', True)
# condition 1 (ker sigma = 0) is Step 1; also pi(Gamma) dim 2 => Gamma phi-saturated
print('dim piGamma', GG.dimension(), ' dim ImS', SS.dimension())
