"""Проверка: eta = (532 th^2 + 126 th + 9) Omega (th = w d/dw, нормировка Omega как у y0 = sum (6n)!/n!^6 z^n)
лежит на прямой C*v, т.е. периоды eta по рациональному базису gamma_j пропорциональны (S v)_j.
Тогда ряд Альмквиста–Гильеры (t-компонента) — это частный случай векторного тождества eta in C*v_Q,
а векторное тождество эквивалентно тому, что v — класс Ходжа (eta in F^2, eta ~ рациональный => (2,2))."""
import sys
import mpmath as mp
src = open('../verify_point.py').read().split("Q = [Yend")[0].replace(
    "mp.mp.dps = int(sys.argv[1]) if len(sys.argv) > 1 else 30", "mp.mp.dps = 40")
exec(src)
S = [[[0, -1, 4, -6, 4, -1][(j-i) % 6] for j in range(5)] for i in range(5)]
v = [0, 1, -15, 6, 1]
Sv = [sum(S[i][j]*v[j] for j in range(5)) for i in range(5)]
eta = [532*Yend[j][2] + 126*Yend[j][1] + 9*Yend[j][0] for j in range(5)]
print('S v =', Sv)
print('eta periods:', [mp.nstr(e, 15) for e in eta])
k = next(i for i in range(5) if Sv[i] != 0)
lam = eta[k]/Sv[k]
print('ratio eta_j/(Sv)_j:', [mp.nstr(eta[i]/Sv[i], 25) if Sv[i] else ('eta=%s' % mp.nstr(eta[i], 5)) for i in range(5)])
print('max |eta - lam S v| =', mp.nstr(max(abs(eta[i]-lam*Sv[i]) for i in range(5)), 5), ' |lam| =', mp.nstr(abs(lam), 10))
print('lam*pi^2 =', mp.nstr(lam*mp.pi**2, 25), ' lam*(2 pi i)^2 =', mp.nstr(lam*(2j*mp.pi)**2, 25))
