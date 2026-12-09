# Independent check of FF-003 example at q=5: point identities, and the first 4 Frobenius trace sums of
# L(E0/F5(s)) and L(E1/F5(s)) (fibrewise character sums incl. infinity) vs the coefficients reported in example_p5.log.
import cypari2
pari=cypari2.Pari(); pari.allocatemem(10**9); g=pari
g('cP=1-s+2*s^3'); g('wP=2*s*(1-s)'); g('AP=s*wP^2-1-cP^2'); g('BP=cP^2')
print('points on E over Q(t):', g('subst(s*wP^2-(1+AP+BP),s,t^2)'), g('subst(cP^2-BP,s,t^2)'))
print('Res(c, s w^2-1)=', g('polresultant(cP,s*wP^2-1)'), ' Res(w, c^2-2)=', g('polresultant(wP,cP^2-2)'))
# fibre traces: a(f) = -sum_X chi(f(X)) over F_{5^k}; f = X^3 + a4 X + a6
def Ssum(k, which):
    g(f'q=5^{k}; F=ffgen(ffinit(5,{k}),\'a)')
    return g('''my(S=0, el=concat([0], (z->vector(q-1,i,z^i))(ffprimroot(F))));
      foreach(el, x,
        my(a4,a6);
        if(%d==0, a4=subst(AP,s,x); a6=subst(BP,s,x), a4=x^2*subst(AP,s,x); a6=x^3*subst(BP,s,x));
        my(disc=4*a4^3+27*a6^2);
        S += -sum(j=1,#el, my(v=el[j]^3+a4*el[j]+a6); if(v==0,0, if(issquare(v),1,-1))));
      \\\\ infinity: r=1/s. E0: a4,a6 degrees 6,6 -> weights (deg<=8,12): I0* at inf (additive) -> 0.
      \\\\ E1: x^2A deg 8, x^3B deg 9 -> at inf a4'=lead(s^2A)=coef s^8, a6'=coef of s^12 in s^3B = 0
      if(%d==1, my(a4=polcoef(s^2*AP,8), a6=polcoef(s^3*BP,12)); a4=a4*F^0; a6=a6*F^0;
         S += -sum(j=1,#el, my(v=el[j]^3+a4*el[j]+a6); if(v==0,0, if(issquare(v),1,-1))));
      S''' % (which,which))
for which,L in [(0,'-152587890625*T^16 + 12207031250*T^15 + 6103515625*T^14 - 39062500*T^11 - 1953125*T^10 + 1562500*T^9 - 62500*T^7 + 3125*T^6 + 2500*T^5 - 25*T^2 - 2*T + 1'),
                (1,'-30517578125*T^15 + 3662109375*T^14 + 488281250*T^13 + 97656250*T^12 + 19531250*T^11 - 3906250*T^10 - 1171875*T^9 - 390625*T^8 + 78125*T^7 + 9375*T^6 + 1250*T^5 - 250*T^4 - 50*T^3 - 10*T^2 - 3*T + 1')]:
    lg=g(f'Vec(log({L}+O(T^5)))')
    mine=[Ssum(k,which) for k in range(1,5)]
    theirs=[lg[k]*k for k in range(1,5)] if len(lg)>4 else None
    print('E%d'%which,'my trace sums',mine,'from their L',[g(f'polcoef(log({L}+O(T^5)),{k})*{k}') for k in range(1,5)])
    print('  L(1/5) factor u-1 multiplicity:', g(f'my(P=subst({L},T,u/5)); valuation(P*5^0, u-1)'))
