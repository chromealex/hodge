"""Brute-force agreement test for scan2 (<=3 runs) and mitm (2q/2q+1 runs)."""
import subprocess
from verify2 import parity_runs, check as check2
from verify_mitm import check as checkm
tot = 0
for B in (10, 12, 14, 16):
    for M in range(B + 4, B + 12):
        out = subprocess.run(['./scan2', str(B), str(M), '4'], capture_output=True, text=True).stdout.splitlines()
        brute = {x for x in range(1, 1 << B, 2) if parity_runs(x, M) <= 3}
        assert check2(B, M, out) == brute, (B, M); tot += len(brute)
for B in (10, 13, 16):
    for q in (2, 3, 4):
        for M in range(B + 6, B + 6 + 2 * q + 4):
            out = subprocess.run(['./mitm', str(B), str(M), str(q), '4'], capture_output=True, text=True).stdout.splitlines()
            got, n = checkm(B, M, out)
            brute = {x for x in range(1, 1 << B, 2) if parity_runs(x, M) in (2 * q, 2 * q + 1)}
            assert got == brute, (B, M, q); tot += len(brute)
print("all agree; nonempty solutions matched:", tot)
