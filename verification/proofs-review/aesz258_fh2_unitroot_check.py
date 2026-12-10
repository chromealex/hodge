"""Own check of FH-2 (verification/aesz258-full-hc/EULER-258.txt): independent of trace258.c / engine.py.
For ordinary MUM CY3 at z in Z_p^x with good reduction, the unit root u of Frob satisfies
u = sum_{n<p} A_n z^n mod p (Dwork), so a_p = tr Frob = u mod p, and c2 = 0 mod p (only one unit root).
A_n = C(2n,n)^2 sum_k C(2n,2k)C(2k,k)^2 16^(n-k) (holomorphic period of AESZ 258, checked in aesz258_geometry_check.py)."""
from math import comb
tab = {17: (-108, 6086), 41: (84, -69290), 73: (132, -438730), 89: (-540, 1236566), 97: (-140, -865434), 113: (1764, 2336614)}
for p, (ap, c2) in tab.items():
    z = pow(512, -1, p)
    u = sum(comb(2*n, n)**2*sum(comb(2*n, 2*k)*comb(2*k, k)**2*16**(n-k) for k in range(n+1))*pow(z, n, p) for n in range(p)) % p
    # control: wrong sign of a_p, wrong z
    zc = pow(-512, -1, p)
    uc = sum(comb(2*n, n)**2*sum(comb(2*n, 2*k)*comb(2*k, k)**2*16**(n-k) for k in range(n+1))*pow(zc, n, p) for n in range(p)) % p
    print(p, 'u mod p', u, 'a_p mod p', ap % p, 'match', u == ap % p, '| -a_p', (-ap) % p, '| c2 mod p', c2 % p, '| control z=-1/512 u', uc)
