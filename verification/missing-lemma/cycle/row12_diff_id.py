import mpmath as mp
exec(open('row12_deform_test.py').read().split("base = ")[0])
cb = list(mp.diffs(bres, 0, 6)); cg = list(mp.diffs(G, 0, 6))
for k in range(7):
    dk = (cg[k]-cb[k])/mp.factorial(k)
    print(k, mp.nstr(dk, 30), mp.identify(dk, ['pi**2', 'zeta(3)', 'pi**4', 'log(2)', 'log(3)', 'log(5)'], tol=mp.mpf(10)**-28))
print('--- pslq')
L2, L3, L5 = mp.log(2), mp.log(3), mp.log(5)
for k in (3, 4):
    dk = (cg[k]-cb[k])/mp.factorial(k)
    basis = [dk, 1, L2, L3, L5, mp.pi**2, mp.zeta(3)]
    if k == 4: basis += [L2**2, L3**2, L5**2, L2*L3, L2*L5, L3*L5, mp.pi**4, mp.pi**2*L2, mp.pi**2*L3, mp.pi**2*L5]
    print(k, mp.pslq(basis, maxcoeff=10**7, maxsteps=10**6))
