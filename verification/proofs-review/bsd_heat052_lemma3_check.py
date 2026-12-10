"""Own check of HEAT-052 Lemma 3 (E34: y^2=x^3-1156x). For l=3 mod 4 prime, p odd prime | l+1, p!=17:
a_l=0, E(F_l)[p^inf] cyclic, and rank of E(Q)/p -> E(F_l)/p (P1,P2 = MW basis) is <= 1; report how often =1."""
import cypari2; pari = cypari2.Pari()
E = pari.ellinit([0, 0, 0, -1156, 0])
gens = pari.ellgenerators(E) if False else None
# Mordell-Weil basis via ellrank (PARI >= 2.15)
r = pari.ellrank(E); P = r[3]
print('rank', r[0], 'points', P)
stats = {'cases': 0, 'a_nonzero': 0, 'noncyclic': 0, 'rank': {}}
for l in pari.primes(2300)[2:]:
    l = int(l)
    if l % 4 != 3 or l == 17: continue
    if int(pari.ellap(E, l)) != 0: stats['a_nonzero'] += 1
    Ered = pari.ellinit([0, 0, 0, -1156, 0], l)
    cyc = [int(c) for c in pari.ellgroup(Ered)]
    for p in pari.factor(l+1)[0]:
        p = int(p)
        if p == 2 or p == 17: continue
        stats['cases'] += 1
        if sum(1 for c in cyc if c % p == 0) != 1: stats['noncyclic'] += 1
        # image of P_i in E(F_l)/p: P_i is p-divisible in cyclic group iff its discrete log ~ order
        n = l + 1; m = n
        while m % p == 0: m //= p
        imgs = []
        for Q in P:
            Qr = pari.ellmul(Ered, [pari.Mod(Q[0], l), pari.Mod(Q[1], l)], m)  # project to p-part
            o = int(pari.ellorder(Ered, Qr))
            imgs.append(o)
        # p-part cyclic of order p^k: point not in pE iff its order = p^k
        pk = n // m
        rk = 1 if any(o == pk for o in imgs) else 0
        stats['rank'][rk] = stats['rank'].get(rk, 0) + 1
print(stats)
