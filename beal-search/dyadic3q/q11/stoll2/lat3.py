import sys; sys.argv=[sys.argv[0]]
exec(open('lat11.py').read().split("gens = []")[0])
gens = pickle.load(open('gens4.pkl','rb'))
_k,_u,_d = eval(open('rigor/newpt.txt').read()); _lg = eval(open('rigor/newlog.txt').read())
gens = gens + [(_d, twist(_lg), ('ram', _k, _u))]
pickle.dump(gens, open('gens5.pkl','wb'))
F3 = GF(3)
txt = open('ImS_Gam.txt').read().split('\n')
def pm(s): return matrix(F3, [[int(c) for c in r.strip(' []').split(',')] for r in s.strip()[1:-1].split(';')])
ImS = pm(txt[0]); Gam = pm(txt[1]); Wm = pm(txt[2])
vP = vector(F3, delta_y('Mod(1,Lpol)')) ; 
print('convention check vP == Gam[0]:', vP == Gam[0], flush=True)
# local image basis
Dall = matrix(F3, [gd for gd,_,_ in gens])
Wsp = Dall.row_space(); print('local image dim (My)', Wsp.dimension(), ' My in Wm:', Wsp.is_subspace(Wm.row_space()))
Wb = Wsp.basis_matrix()
def coords12(v): return Wb.solve_left(vector(F3, v))
# lattice
MPt = 3**(PREC+E)
def zmul(v):   # zeta * v on twisted pairs
    out=[]
    for i in range(10):
        c0,c1 = v[2*i], v[2*i+1]; out += [-c1, c0-c1]
    return out
cols = []
for _,lv,_ in gens:
    v = [ZZ(c) % MPt for c in lv]; cols += [v, zmul(v)]
Mbig = matrix(ZZ, cols + [[MPt if i==j else 0 for j in range(20)] for i in range(20)])
H = Mbig.hermite_form(); Bm = H[:20]          # rows: basis of Lambda (scaled 3^E)
print('elementary divisors of Lambda (3-adic vals):', [valuation(x,3) for x in Bm.elementary_divisors()], flush=True)
Bi = Bm.inverse()
Zm = matrix(ZZ, [zmul([1 if k==j else 0 for k in range(20)]) for j in range(20)])  # row j = zeta*e_j
Phi = identity_matrix(ZZ,20) - Zm      # row-vector convention: v -> v*Phi
Cm = (Bm*Phi*Bi).change_ring(ZZ)

Ci = Cm.inverse()
S, U, V = Cm.smith_form()   # S = U*Cm*V
dg = [S[i,i] for i in range(20)]
print('phi smith diag 3-vals:', [valuation(x,3) if x else 'inf' for x in dg])
idx3 = [i for i in range(20) if valuation(dg[i],3)>=1]
def lamcoord(v):  # v in Z^20 (twisted log * 3^E) in Lambda -> integer coords
    c = vector(QQ, v)*Bi; return c
def cls(c):  # Lambda-coords -> Lambda/phi Lambda in F3^10: x = y*Cm + r ; use V: c*V coords mod diag
    w = c*V
    return vector(F3, [w[i] for i in idx3])
def divphi(c):   # returns c*Ci if integral (3-adically) else None
    w = c*Ci
    if all(valuation(x,3) >= 0 if x else True for x in w): return w
    return None
# rho
rows12 = []; rows10 = []
for gd,lv,_ in gens:
    c = lamcoord([ZZ(x)%MPt for x in lv])
    assert all(valuation(x,3)>=0 if x else True for x in c)
    rows12.append(coords12(gd)); rows10.append(cls(c))
A12 = matrix(F3, rows12); A10 = matrix(F3, rows10)
rho = A12.solve_right(A10)    # 12x10 with A12*rho = A10
print('rho consistent:', A12*rho == A10, ' rank rho', rho.rank(), flush=True)
kerrho = rho.left_kernel()
Sc = matrix(F3,[coords12(r) for r in ImS.rows()]); Gc = matrix(F3,[coords12(r) for r in Gam.rows()])
SS = Sc.row_space(); GG = Gc.row_space()
print('dim ker rho', kerrho.dimension(), ' dim(ker rho ∩ ImS)', kerrho.intersection(SS).dimension(), ' ⊆ piGamma?', kerrho.intersection(SS).is_subspace(GG))
Tt=[[0,0,0,0,0,0,1,0,0,0,1,2,0,1,0,0,0,0,1,0,0,0,1,1,0,1,1,2],[0,0,0,0,0,0,0,0,0,0,2,1,2,0,2,1,0,0,2,0,0,0,0,2,0,1,2,0],[0,0,0,0,0,0,2,0,0,0,0,0,1,2,1,2,0,0,0,0,0,0,2,0,0,1,0,1]]
print('torsion classes in ker rho:', [coords12(t) in kerrho for t in Tt], ' span of torsion == ker rho:', matrix(F3,[coords12(t) for t in Tt]).row_space()==kerrho)
print('rho(ImS) dim', (Sc*rho).rank(), ' rho(piGamma) dim', (Gc*rho).rank(), flush=True)
pickle.dump(dict(Bm=Bm, Cm=Cm, V=V, idx3=idx3, rho=rho, Wb=Wb, Sc=Sc, Gc=Gc), open('lat3.pkl','wb'))
