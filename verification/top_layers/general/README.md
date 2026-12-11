# Second layer at the Fermat point for d = 4, 6 (paper9)

Fake linear cycles P = prod_j sum_k x_{2j}^{d-2-k}(c_j x_{2j+1})^k: second-order cone codim >= ell + e for ALL c.

    python3 fake_system.py n d                 # exact L, Q over Q (pickle in /tmp); prints gamma-exponent types
    SEED=1 NV=60 python3 fake_cert_p.py n d e 32003 [ctrl]   # Singular scripts /tmp/certp_n_d_e_ch*.sing
    for c in ch0 ch1 ...; do Singular -q /tmp/certp_n_d_e_$c.sing | tail -1; done   # want 1 (unit ideal); ctrl -> 0
    python3 fake_cert.py 4 4 2                 # same over Q (small case)
    python3 quadric_locus.py d p [n]           # codim of image of differential for CI (1,..,1,2) locus
    python3 gap_general.py n d                 # elementary tangent-gap count (Villaflor Thm 1.3 (8) check)

Results (2026-12-11, cloud, Singular 4):
| (n,d) | ell | c2 | e | charts | control | one-factor | quadric locus codim |
|---|---|---|---|---|---|---|---|
| (4,4) | 6 | 8 | 2 | 1,1,1 (over Q and F_32003) | 0 | dim 0 | 8 |
| (4,6) | 19 | 32 | 13 | 1,1,1 (seed 1; also old pipeline + reviewer's own code) | 0 | e=18 dim 0 | 32 |
| (6,4) | 19 | 26 | 8 | 1,1,1,1 (seeds 1,3; default seed gave chart2 = (s3): unlucky slice) | 0 | dim 0 | 26 |
Gap counts: (4,4) 8/8, (4,6) 32/32, (6,4) 26/26 (case 1 / case 2 minima).
