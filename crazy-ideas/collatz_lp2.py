exec(open('collatz_lp.py').read().split('for w in')[0])
import sys
for w,k,N in [(4,8,12000),(4,8,40000),(3,12,20000),(3,20,20000),(4,12,40000)]:
    st=run(w,N,k); print(w,k,N,'FEASIBLE' if st==0 else 'infeasible' if st==2 else st,flush=True)
