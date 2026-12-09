"""Independent check (no period formula): for every residual component S and every covering CI Z found by ci_cover
(support contained in P), the first-order condition of Kloosterman Lemma 4.12 must hold: each monomial x^m, m in S,
lies in I_4, I = (A_1..A_4, B_1..B_4).  Also a control: a CI whose support is NOT inside P must fail for some m.
Usage: python3 tangent_check.py p"""
import sys, itertools, subprocess, pickle, json, random
p = sys.argv[1] if len(sys.argv) > 1 else '1009'
sys.argv = [sys.argv[0], p]
exec(open('ci_supports.py').read().split("if __name__")[0])
exec(open('ci_cover.py').read().split("sup = {}")[0].split("exec(src)")[1])   # reps
sup = json.load(open(f'ci_rep_supports_{p}.json'))
res = pickle.load(open('/tmp/res4.pkl', 'rb'))
def relabel(des, pi):
    return [(k, tuple(pi[v] for v in vs)) for k, vs in des]
def in_ideal(des, monos):
    eqs = [e for k, v in des for e in block(k, v)]
    gens = ','.join([a for a, b in eqs] + [b for a, b in eqs])
    ms = ','.join('*'.join(f'x({i})^{e}' for i, e in enumerate(m) if e) for m in monos)
    s = f"ring R={p},(x(0..7)),dp; ideal I={gens}; I=std(I); ideal M={ms}; int k; for(k=1;k<=size(M);k++){{ reduce(M[k],I)==0; }} quit;"
    out = subprocess.run(['Singular', '-q'], input=s, capture_output=True, text=True).stdout.split()
    return [o == '1' for o in out]
perms = list(itertools.permutations(range(8)))
random.seed(1)
for S, (op, P) in res.items():
    P = set(P); good = bad = ctrl_fail = ctrl = 0
    for name, su in sup.items():
        for pi in random.sample(perms, 400):
            # support of the relabelled design: variable v of the representative goes to pi[v]
            img = {tuple(a[[pi[v] for v in range(8)].index(k)] for k in range(8)) for a in map(tuple, su)}
            des = relabel(reps[name], pi)
            ok = all(in_ideal(des, S))
            if img <= P:
                good += ok; bad += (not ok)
            elif ctrl < 20:
                ctrl += 1; ctrl_fail += (not ok)
    print(S, 'persistent CI: tangent ok', good, 'FAIL', bad, '| control (support not in P):', ctrl_fail, 'of', ctrl, 'fail as expected', flush=True)
