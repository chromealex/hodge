#!/usr/bin/env python3
"""
kforce_verify.py -- independent check of the k-forcing certificates (BAKER3Q.md Section 12.1).

Reads lines "q n l_1 ... l_n" (output of kforce.c) and, for each q, recomputes from scratch, with
PARI (cypari2), the sets S_l of admissible k mod q and checks that their intersection is {-1 mod q}.

Method (deliberately different from kforce.c, which scans all x in F_l):
  * H = (F_l^*)^q is enumerated as {g^(q j)}; the candidates x are the cube roots of 2 + h (h in H)
    together with the three roots t_i of X^3 - 2 (the case x^3 - 2 = 0, i.e. l | z);
    cube roots via PARI polrootsmod.
  * chi(a) = znlog(a^((l-1)/q), w) with w = g^((l-1)/q) of exact order q (PARI znlog).
  * For each candidate: k = chi(x - t_i)/chi(eps(t_i)) over the i with x != t_i must agree.
Also checks: q, l prime (isprime, deterministic for these sizes: PARI isprime is a proof),
l = 1 mod 6q, X^3 - 2 has 3 roots mod l, and the trivial solution x = 1 gives k = -1.

Usage: python3 kforce_verify.py kforce_cert.txt
"""
import sys
import cypari2

pari = cypari2.Pari()
pari.allocatemem(2 * 10**9, silent=True) if hasattr(pari, "allocatemem") else None


def S_of_l(q, l):
    assert pari.isprime(l) and (l - 1) % (6 * q) == 0
    g = int(pari.znprimroot(l).lift())
    ex = (l - 1) // q
    w = pow(g, ex, l)
    assert w != 1 and pow(w, q, l) == 1
    t = sorted(int(r.lift()) for r in pari.polrootsmod(pari(f"x^3-2"), l))
    assert len(t) == 3 and all(pow(ti, 3, l) == 2 for ti in t)
    W = pari.Mod(w, l)

    def chi(a):
        b = pow(a % l, ex, l)
        return int(pari.znlog(pari.Mod(b, l), W, q))

    e = [chi(1 + ti + ti * ti) for ti in t]
    assert any(e), "useless prime in certificate"
    gq = pow(g, q, l)
    cands = set(t)
    h = 1
    for _ in range(ex):
        c = (2 + h) % l
        for r in pari.polrootsmod(pari(f"x^3-{c}"), l):
            cands.add(int(r.lift()))
        h = h * gq % l
    assert h == 1
    S = set()
    trivial_k = None
    for x in cands:
        assert (pow(x, 3, l) - 2) % l == 0 or pow((pow(x, 3, l) - 2) % l, ex, l) == 1
        ks = set()
        ok = True
        for i in range(3):
            if x == t[i]:
                continue
            d = chi(x - t[i])
            if e[i] == 0:
                ok = ok and d == 0
            else:
                ks.add(d * pow(e[i], -1, q) % q)
        if not ok or len(ks) > 1:
            continue
        if not ks:
            return set(range(q)), None
        S |= ks
        if x == 1:
            trivial_k = ks.pop()
    assert trivial_k == q - 1, "trivial solution must give k = -1"
    return S, len(cands)


def main(fn):
    nq = nl = 0
    qs = []
    for line in open(fn):
        if line.startswith("#") or not line.strip():
            continue
        a = list(map(int, line.split()))
        q, n, ls = a[0], a[1], a[2:]
        assert len(ls) == n and pari.isprime(q)
        S = set(range(q))
        for l in ls:
            Sl, _ = S_of_l(q, l)
            S &= Sl
        assert S == {q - 1}, (q, S)
        nq += 1
        nl += n
        qs.append(q)
    print(f"verified {nq} primes q ({min(qs)}..{max(qs)}), {nl} auxiliary primes l: k = -1 (mod q) forced for each")
    return qs


if __name__ == "__main__":
    qs = main(sys.argv[1])
    if len(sys.argv) > 2:
        lo, hi = int(sys.argv[2]), int(sys.argv[3])
        allq = [int(p) for p in pari.primes([lo, hi])]
        assert sorted(qs) == allq, "certificate does not cover every prime in range"
        print(f"certificate covers every prime q in [{lo}, {hi}] ({len(allq)} primes)")
