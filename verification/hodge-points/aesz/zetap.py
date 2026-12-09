"""ζ_p(3) по формуле ζ_p(s) = 1/(s-1) lim p^{-N} Σ_{0<j<p^N, p∤j} j^{1-s}  (Кубота–Леопольдт, ω^{1-s}-ветвь)."""
def zetap3(p, N):
    M = p**(2*N+4)
    s = 0
    for j in range(1, p**N):
        if j % p: s = (s + pow(j*j, -1, M)) % M
    # s делится на p^N (по модулю точности) -> s/p^N, затем /2
    assert s % p**N == 0, 'not divisible'
    return (s // p**N) * pow(2, -1, M) % (M // p**N), N   # точность примерно p^(N - const)
if __name__ == '__main__':
    import sys
    p, N = int(sys.argv[1]), int(sys.argv[2])
    for n in range(N-2, N+1):
        z, _ = zetap3(p, n); print(n, z % p**(n))
