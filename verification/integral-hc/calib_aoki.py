import numpy as np
from ihc_core import *
M = idem_coeffs()
P0 = plane_forms(); jp = jac_dict(P0); ja = jac_dict(aoki_forms())
vp = phi_raw(jp); c = vp[np.argmax(abs(vp))]
vp = vp/c; va = phi_raw(ja)/c
print('int err', abs(vp-np.round(vp.real)).max(), abs(va-np.round(va.real)).max())
va = np.round(va.real); vp=np.round(vp.real)
print('aoki entries', np.unique(va), 'gcd', np.gcd.reduce(va.astype(int)))
print('ZZ prim (expect 60):', pairing(va,va,M))
print('ZP0 prim :', pairing(va,vp,M), ' => Z.P0 =', pairing(va,vp,M)+6/6)
def raw(Ja,Jb): return sum(c*Jb.get(tuple(4-np.array(g)),0) for g,c in Ja.items())
K=(21-1/6)/raw(jp,jp)
print('K-formula ZZ:', 36/6+K*raw(ja,ja), ' ZP0:', 6/6+K*raw(ja,jp))
