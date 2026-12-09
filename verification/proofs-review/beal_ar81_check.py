"""Own check of Beal AR81 sec.2-3 (feature/beal-search 9d4417c): cubic identities in Q(5^(1/3)), the nonprimitive
solution, the four surviving Cremona models = quadratic twists of E*: y^2=x^3-30x+65, |a_l| equal at good primes,
conductors, and the mod-11 fourth-power trace table."""
import cypari2; pari = cypari2.Pari()
print(pari('X=Mod(x,x^3-5); e=1-4*X+2*X^2; [(X-2)^3+3*e==0, X^2-5/2+81/250*e^4*(X/(X-2))^11==0, norm(X-2)]'))
print('A^3+B^11-5Z^3 =', pari('A=2*3^7;Z=3^7;B=-9; A^3+B^11-5*Z^3'))
E = '[0,0,0,-30,65]'
print('E* = E(2,1,5): -3dAZ, d(dZ^3+A^3) =', -3*5*2*1, 5*(5*1+8))
curves = {'10800n1': '[0,0,0,-6750,219375]', '10800o1': '[0,0,0,-750,-8125]', '10800ba1': '[0,0,0,-270,1755]', '10800bb1': '[0,0,0,-30,-65]'}
print('cond E* =', pari('ellglobalred(ellinit(%s))[1]' % E))
TW = {'10800n1': 15, '10800o1': -5, '10800ba1': 3, '10800bb1': -1}
for name, c in curves.items():
    D = TW[name]
    print(name, 'conductor', pari('ellglobalred(ellinit(%s))[1]' % c),
          'equals twist of E* by', D, ':', pari('[0,0,0,-30*(%d)^2,65*(%d)^3]==%s' % (D, D, c)),
          '| |a_l| equal for 7<=l<3000:', pari('my(E=ellinit(%s),F=ellinit(%s),ok=1); forprime(l=7,3000, if(abs(ellap(E,l))!=abs(ellap(F,l)),ok=0)); ok' % (E, c)))
print('fourth-power traces mod 11 (det 1):', {t: ((t*t-2)**2-2) % 11 for t in (1, 4, 7, 10)}, ' ord_5(67) =', pari('znorder(Mod(67,5))'), ' 67 mod 11,3:', 67 % 11, 67 % 3)
