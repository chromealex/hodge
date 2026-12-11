"""Newforms of weight 2, trivial character, as (name, field poly, {l: a_l as polmod or int})."""
import functools
from frey import pari

@functools.lru_cache(None)
def newforms(N, LM=200):
    if N < 11: return []
    mf = pari.mfinit([N, 2], 0)
    B = pari.mfeigenbasis(mf)
    res = []
    for i, f in enumerate(B):
        P = pari.mffields(mf)[i]
        c = pari.mfcoefs(f, LM)
        res.append(("%d.%d" % (N, i), P, c))
    return res

def norm_diff(form, l, t):
    """Norm_{K_f/Q}(t - a_l(f)) as integer."""
    name, P, c = form
    a = c[l]
    if int(pari.poldegree(P)) <= 1:
        return int(t - pari.lift(a) if pari.type(a) == '"t_POLMOD"' else t - a)
    return int(pari.norm(pari.Mod(t - pari.lift(a), P)))

def norm_mult(form, l):
    """Norm((l+1)^2 - a_l(f)^2)."""
    name, P, c = form
    a = pari.lift(c[l]) if pari.type(c[l]) == '"t_POLMOD"' else c[l]
    if int(pari.poldegree(P)) <= 1: return int((l + 1)**2 - a**2)
    return int(pari.norm(pari.Mod((l + 1)**2 - a**2, P)))
