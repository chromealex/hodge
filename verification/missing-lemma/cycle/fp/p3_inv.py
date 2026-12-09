"""Eigen-P^3 search: 3-spaces Lambda in P^5, sums of whole eigenspaces of g in G x| S_6, such that the sextic surface
X_psi cap Lambda is reducible or has 1-dim singular locus (=> may contain a surface component of degree <6).
Outputs a Singular script. usage: p3_inv.py p psi_num psi_den > out.sing"""
import sys, itertools
p = int(sys.argv[1]); pn, pd = int(sys.argv[2]), int(sys.argv[3])
assert (p-1) % 360 == 0
psi = pn*pow(pd, -1, p) % p
gen = next(g for g in range(2, p) if all(pow(g, (p-1)//q, p) != 1 for q in [q for q in range(2, p) if (p-1) % q == 0 and all(q % r for r in range(2, q))]))
def root(n): return pow(gen, (p-1)//n, p)
z6 = root(6)
def partitions(n, mx=None):
    mx = n if mx is None else mx
    if n == 0: yield []; return
    for k in range(min(n, mx), 0, -1):
        for r in partitions(n-k, k): yield [k]+r
def rref(B):
    M = [list(r) for r in B]; rows = len(M); piv = 0; r = 0
    for c in range(6):
        pr = next((i for i in range(r, rows) if M[i][c] % p), None)
        if pr is None: continue
        M[r], M[pr] = M[pr], M[r]; iv = pow(M[r][c], -1, p); M[r] = [x*iv % p for x in M[r]]
        for i in range(rows):
            if i != r and M[i][c]: f = M[i][c]; M[i] = [(a - f*b) % p for a, b in zip(M[i], M[r])]
        r += 1
        if r == rows: break
    return tuple(tuple(x) for x in M)
seen = {}
for part in partitions(6):
    cycles = []; s = 0
    for L in part: cycles.append(list(range(s, s+L))); s += L
    for prods in itertools.product(range(6), repeat=len(cycles)):
        if sum(prods) % 6: continue
        eig = {}
        for cyc, a in zip(cycles, prods):
            L = len(cyc); c = root(6*L)
            for j in range(6*L):
                lam = pow(c, j, p)
                if pow(lam, L, p) != pow(z6, a, p): continue
                v = [0]*6; inv = pow(lam, -1, p)
                for k, i in enumerate(cyc): v[i] = pow(inv, k, p)
                eig.setdefault(lam, []).append(v)
        spaces = list(eig.values()); dims = [len(sp) for sp in spaces]
        for choice in itertools.product([0, 1], repeat=len(spaces)):
            if sum(d for d, c in zip(dims, choice) if c) != 4: continue
            B = [v for sp, c in zip(spaces, choice) if c for v in sp]
            R = rref(B)
            # skip Lambda inside a coordinate hyperplane (psi-independent)
            if any(all(row[i] == 0 for row in R) for i in range(6)): continue
            seen.setdefault(R, (part, prods))
print('// p', p, 'psi', pn, pd, 'distinct Lambda', len(seen), file=sys.stderr)
out = ['ring r=%d,(u0,u1,u2,u3),dp;' % p, 'option(redSB);', 'int nred; int nsing;',
       'proc chk(matrix B, string tag){ ideal xx; int i; for(i=1;i<=6;i++){ xx[i]=B[1,i]*u0+B[2,i]*u1+B[3,i]*u2+B[4,i]*u3; }',
       ' poly f=0; poly pr=1; for(i=1;i<=6;i++){ f=f+xx[i]^6; pr=pr*xx[i]; } f=f-%d*pr;' % (6*psi % p),
       ' if(f==0){ print("ZERO "+tag); return(); }',
       ' list L=factorize(f,2); int nf=size(L[1]); int sd=dim(std(jacob(f)+ideal(f)));',
       ' if(nf>1 or L[2][1]>1 or sd>=2){ print("HIT "+tag+" nfactors="+string(nf)+" mult="+string(L[2])+" degs="+string(deg(L[1][1]))+" singdim="+string(sd-1)); }',
       '}']
for k, (R, (part, prods)) in enumerate(seen.items()):
    ent = ','.join(str(x) for row in R for x in row)
    out.append('chk(matrix(ideal(%s),4,6),"%d %s %s");' % (ent, k, ''.join(map(str, part)), ''.join(map(str, prods))))
out.append('quit;')
print('\n'.join(out))
