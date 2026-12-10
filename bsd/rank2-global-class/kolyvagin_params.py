# Parameters for task DH-1 (derived Heegner classes for E34 = y^2 = x^3 - 1156x).
# Checks: (1) for primes l = 3 mod 4: a_l = 0 and E(F_{l^2}) = E[l+1] = (Z/(l+1))^2;
# (2) auxiliary fields F = Q(sqrt(-D)) with 2,17 split and analytic rank E^F = 1;
# (3) Kolyvagin primes l = 3 mod 4, l = -1 mod p, l inert in F, and the tame
#     determinant det(red_l P, red_l Q) mod p in E(F_{l^2})/p = (Z/p)^2.
import cypari2
pari = cypari2.Pari(); pari.allocatemem(10**9)
E = pari.ellinit([0, 0, 0, -1156, 0])
P, Q = [-16, 120], [-2, 48]
bad = 0
for l in range(3, 20000):
    if not pari.isprime(l) or l % 4 != 3 or l == 17: continue
    if pari.ellap(E, l) != 0: bad += 1; continue
    if l < 3000:
        Fl2 = pari('ffgen(%d^2)' % l)
        El = pari.ellinit(E[:5], Fl2)
        cyc = pari.ellgroup(El)
        if list(cyc) != [l + 1, l + 1]: bad += 1
print("check (1): l=3 mod 4, l<20000: failures =", bad)

def tame_det(l, p):
    # E(F_{l^2}) = E[l+1]; with m=(l+1)/p, the reductions mP, mQ lie in E[p].
    # det(red P, red Q) mod p is nonzero iff the Weil pairing e_p(mP, mQ) != 1.
    # Returned: k with e_p(mP,mQ) = zeta^k, zeta = w^((l^2-1)/p), w = ffprimroot.
    g = pari('ffgen(%d^2)' % l)
    El = pari.ellinit(E[:5], g)
    m = (l + 1) // p
    R1 = pari.ellmul(El, [P[0] * g ** 0, P[1] * g ** 0], m)
    R2 = pari.ellmul(El, [Q[0] * g ** 0, Q[1] * g ** 0], m)
    e = pari.ellweilpairing(El, R1, R2, p)
    w = pari.ffprimroot(g); z = w ** ((l * l - 1) // p)
    for k in range(p):
        if z ** k == e: return k

res = []
for D in range(3, 300):
    if not pari.isfundamental(-D) or D % 8 != 7 or pari.kronecker(-D, 17) != 1: continue
    if pari.ellanalyticrank(pari.ellinit(pari.elltwist(E, -D)))[0] != 1: continue
    res.append((D, int(pari.qfbclassno(-D))))
print("check (2): F=Q(sqrt(-D)), 2,17 split, rank E^F=1 (D<300):", res)
print("check (3): Kolyvagin primes and tame determinants")
for p in [5, 13, 17 + 12, 37, 41]:
    for D, h in res[:6]:
        if pari.kronecker(-D, p) == 0: continue
        ls = [l for l in range(3, 4000) if pari.isprime(l) and l % 4 == 3 and (l + 1) % p == 0
              and pari.kronecker(-D, l) == -1][:2]
        print(f"  p={p} D={D} h={h} (p {'split' if pari.kronecker(-D,p)==1 else 'inert'} in F):",
              [(l, h * (l + 1), tame_det(l, p)) for l in ls])
for D, h in res[:6]:
    ls = [l for l in range(3, 6000) if pari.isprime(l) and l % 4 == 3 and (l + 1) % 65 == 0 and pari.kronecker(-D, l) == -1][:1]
    print(f"  M=65 D={D}: l, [F[l]:F], det mod 5, det mod 13 =", [(l, h * (l + 1), tame_det(l, 5), tame_det(l, 13)) for l in ls])

# (4) Since P, Q are F_l-rational and p | l+1, p not | l-1, the Weil pairing is trivial,
# so det = 0 ALWAYS (as observed above). The tame localisation E(Q)/p -> E(F_l)/p = Z/p has
# a kernel line ("tame fine line"), the analogue of ker(res_p) spanned by Castella's kappa_p.
# Print t_l(P), t_l(Q) in E(F_l)[p^inf]/p and the kernel direction t(Q)P - t(P)Q.
def tame_line(l, p):
    El = pari.ellinit(E[:5], l)
    N = l + 1; v = 0
    while N % p == 0: N //= p; v += 1
    R1 = pari.ellmul(El, P, N); R2 = pari.ellmul(El, Q, N)
    # reduce to E(F_l)[p^v] / p : multiply by p^(v-1) to land in E[p] (cyclic, order p)
    S1 = pari.ellmul(El, R1, p ** (v - 1)); S2 = pari.ellmul(El, R2, p ** (v - 1))
    # NB: this detects images mod p only if E(F_l)[p^inf] is cyclic (true: Frobenius fixes a line of E[p]).
    gen = S1 if S1 != [0] else S2
    if gen == [0]: return v, (0, 0)
    def dl(S):
        for k in range(p):
            if pari.ellmul(El, gen, k) == S: return k
    return v, (dl(S1), dl(S2))
print("check (4): tame fine line ker(E(Q)/p -> E(F_l)/p); (v_p(l+1), (t(P), t(Q)) up to scalar)")
for p, ls in [(5, [19, 59, 79, 139, 199]), (13, [103, 311, 467, 727]), (29, [347, 463, 811]), (41, [163, 491])]:
    print("  p=%d:" % p, [(l,) + tame_line(l, p) for l in ls])
