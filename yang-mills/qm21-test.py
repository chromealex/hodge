"""Finite-state factor-graph controls for the QM-21 projection lemma."""
import itertools
import numpy as np

rng = np.random.default_rng(20261210)
count = 0
worst = 0.0
for n in [3, 4, 5, 6]:
    for trial in range(12):
        edges = [(i, j) for i in range(n) for j in range(i+1, n)
                 if rng.random() < .45]
        S = []
        for i in rng.permutation(n):
            if all(tuple(sorted((i, s))) not in edges for s in S):
                S.append(int(i))
        R = [i for i in range(n) if i not in S]
        if not R:
            continue
        d = max(sum(tuple(sorted((s,t))) in edges for t in R) for s in S)
        x = np.array(list(itertools.product([-1,1], repeat=n)))
        l = x @ rng.normal(size=n)
        for i,j in edges:
            l += rng.uniform(-2,2)*x[:,i]*x[:,j]
        p = np.exp(l-l.max())
        p /= p.sum()
        Es = []
        for i in range(n):
            E = np.zeros((len(p),len(p)))
            for a in range(len(p)):
                b = a ^ (1 << (n-i-1))
                z = p[a]+p[b]
                E[a,a] = p[a]/z
                E[a,b] = np.sqrt(p[a]*p[b])/z
            Es.append(E)
        I = np.eye(len(p))
        P = I.copy()
        for s in S:
            P = P @ Es[s]
        H = sum(I-E for E in Es)
        lam,V = np.linalg.eigh(P)
        U,W = V[:,lam>.5],V[:,lam<.5]
        A,B,D = U.T@H@U,U.T@H@W,W.T@H@W
        T = A-B@np.linalg.solve(D,B.T)
        worst = min(worst,np.linalg.eigvalsh(T-A/(1+d))[0])
        assert np.linalg.eigvalsh(D)[0]>1-1e-10
        assert np.linalg.eigvalsh(T-A/(1+d))[0]>-1e-10
        assert np.linalg.eigvalsh(H-(P@H@P/(2*(1+d))+(I-P)/2))[0]>-1e-10
        count += 1
assert count == 45
print({"status":"PASS","models":count,"worst_schur_eigenvalue":float(worst)})
