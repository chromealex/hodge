#!/bin/sh
# Certificate (B) of GAP-20-31.md for ALL fake linear cycles: the second-order cone has codim >= 32.
# delta_j = c_j^6 + 1; the obstruction is sum_j delta_j q_j, so only [delta0:delta1:delta2] in P^2 matters.
# Slice e = 13 of ker L, mod 32003, charts of P^2: (1,r,s), (0,1,s), (0,0,1). Each must print 1
# (the projection to the delta-chart of {slice meets C2} is empty). Control (CTRL=1: slice contains a join direction,
# which lies in C2 for every delta) must print 0.
# Needs Singular and /tmp/gammaLQ.pkl (built by gamma_system.py on first run, ~2 min).
cd "$(dirname "$0")"
for m in three chart1 chart2; do
  python3 gamma_slice.py 13 $m 32003 2>/dev/null > /tmp/cert_$m.sing
  printf "%s: " $m; cat /tmp/cert_$m.sing elim_tail.sing | Singular -q | tail -1
done
CTRL=1 python3 gamma_slice.py 13 three 32003 2>/dev/null > /tmp/cert_ctrl.sing
printf "control: "; cat /tmp/cert_ctrl.sing elim_tail.sing | Singular -q | tail -1
# one fake factor (delta = (1,0,0)): cone independent of c; slice e = 18 empty => codim >= 37
python3 gamma_slice.py 18 one 32003 2>/dev/null > /tmp/cert_one18.sing
printf "one-factor e=18 (Krull dim, want 0): "; (cat /tmp/cert_one18.sing; echo 'ideal G=std(I); print(dim(G)); quit;') | Singular -q | tail -1
