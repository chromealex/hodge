# HODGE — handoff, stages 71–72: high-precision continuation in real fixed coordinates

Base: 4628ebaec330ddaff956374240ecd8c3c29d3421.
Source: 8cb2b0ee63a3bb60159e142c20392ef0c20231aa.
Tests: c3b3c11773c5996c69682411f95001187e745a46.
Saved interval endpoints: e533ee1f07a6805e57e2970424dd4df65332122f.

## Result

Using the stage-70 rational conjugation constraints, transport just the three columns of the period matrix restricted to c=(a,2b,2b-d,b,d). Increase the fixed-point scale from 10^80 to 10^180 and Taylor order from 220 to 420. Both special-fiber calculations completed successfully with the same 80-step path, maximum majorant 4 and pivot 0. One cross product per fiber was certified in the selected chart. Both resulting projective interval vectors overlap the earlier stage-68 intervals in every coordinate, in the same normalization.

The new finite coefficient-height exclusions in the original five-coordinate basis are:

| z | exact excluded height | increase over stage 68 |
|---|---:|---:|
| 1331/8 | 2517768513499204543224658084332361537432496250104813098857832 | approximately 2.32793e40 |
| 125/27 | 22957591558816716707950707000483781944639023951603104447352859487 | approximately 9.79106e39 |

The two independent projective ratios b/a and d/a have certified interval widths less than 1.28e-91 on the first fiber and 1.92e-97 on the second. The reconstructed dependent ratios have widths less than 3.31e-91 and 5.10e-97 respectively. The pivot ratio is exactly 1. These are widths of enclosures, not asserted exact decimal expansions.

These bounds exclude all nonzero integer vectors of coefficient height up to the stated integer in the transported rational Fermat-cycle basis, conditional on the stage-36 period/basis identification and the stage-70 conjugation theorem. They neither exclude arbitrary-height rational vectors nor establish algebraicity, irrationality, or algebraic independence of the ratios. No new exact Hodge-rank bound.

## Higher-precision initial conditions

For k=1,...,5 retain the gamma integral identity used in stage 36. Integrate the even Taylor polynomial of exp(-u^6) through order 2600 on [0,3]. Its integral is a rational upper bound for the truncated integral, and the next odd polynomial gives a lower bound. On the remaining interval [3,infinity), the integral of 6*u^(k-1)*exp(-u^6) is bounded by the integral of 6*u^5*exp(-u^6), which is exp(-729). Since e>8/3, a rational upper bound is (3/8)^729. Thus all five gamma values lie in exact rational intervals of width less than 10^-250 (verified directly in tests). All operations use Fraction until conversion by outward rounding at the chosen fixed-point scale.

The initial period jet is the stage-36 jet, but multiply its five columns by the integral stage-70 matrix B before continuation. The resulting three columns are the old column 0, twice column 1 plus twice column 2 plus column 3, and column 4 minus column 2. By linearity of the scalar differential equation these three columns obey the identical recurrence and Taylor majorant.

The reduced step is the same integer interval recurrence as stage 36. An exact unit test compares every endpoint in every jet entry of a three-column step against the five-column implementation padded with two zeros, at the same precision and Taylor order. The new module temporarily changes the stage-36 global scale inside a context manager and clears the old interval-valued gamma cache on entry and exit. It is not designed for concurrent mixed-precision evaluation, and interval objects must not escape the precision context. Only scale-tagged integers and rational witnesses are returned by certificate().

## Lattice witnesses and saved endpoints

At pivot a=1, use the independent coordinates b and d, corresponding to indices (3,4) of the original five-coordinate vector. As in stage 68, rounded integers A_i at scale T and certified errors e_i give a nonzero lattice vector (q,A_1*q-T*p_1,A_2*q-T*p_2) for a hypothetical integer representative, with squared length at most H^2*(1+e_1^2+e_2^2). The bound uses the exact shortest nonzero squared norm D, not a heuristic shortest-vector estimate. Strict inequality H^2*(1+e_1^2+e_2^2)<D gives the reported heights.

The first selected scale is 3*10^91; the second is 10^97. The shortest-vector enumeration visits four and six recursion nodes, respectively, in the verified unimodular reduced bases. The scales come from a deterministic finite menu, not a proof of global optimality.

docs/stage72-intervals.json records exact independent interval endpoints as decimal strings scaled by 10^180, the selected scales, exact shortest squared norms and heights. To replay only the height witnesses without period continuation, run from the repository root:

    python3 - <<'PY'
    import json
    import invariant_periods as ip
    from spin_reduced_precision import precision
    from spin_height import bound, strengthen
    data=json.load(open('docs/stage72-intervals.json'))
    with precision(data['scale_power']):
        for record in data['records']:
            a=ip.I(1)
            b=ip.I(*map(int,record['b']))
            d=ip.I(*map(int,record['d']))
            w=strengthen(bound([a,b.scale(2),b.scale(2)-d,b,d],(3,4),
                               record['T_factor']*10**record['T_power']))
            assert w['excluded_integer_height']==int(record['height'])
            assert w['shortest_squared']==int(record['shortest_squared'])
            print(record['z'],w['excluded_integer_height'])
    PY

This replay checks the lattice certificate for the saved endpoints; it does not independently certify the analytic continuation.

## Verification and limitations

Local execution of the high-order entry point completed with exit code zero; the four new unittest controls all passed in 10.172 seconds. The tests cover the stricter gamma enclosures and containment in the old gamma bounds, scale restoration after an exception, exact equality of the three-column and padded five-column Taylor step, and a known rational kernel of height seven not excluded by the new search. New source and test Git blob hashes match the remote files:

- spin_reduced_precision.py: ae3caecf5b8d3ca5f3505c2669fed7fbe1951267
- tests/test_spin_reduced_precision.py: 1f2bcee2e705ed2017e50f17b27d72aa5c29b6cc

The existing local compact transcription of the stage-36 backend from stage 68 was used again; it is not byte-identical to the repository's invariant_periods.py. The new module and tests were executed locally, and the old stage-68 outputs were used for the overlap comparison. Full original-repository checkout execution, complete historical regression suite and remote CI were not performed. The saved endpoints are the two independent ratios from that run. Reproduce in a checkout with:

    python3 -m unittest discover -s tests -p test_spin_reduced_precision.py -v
    python3 spin_reduced_precision.py

The second command prints all five ratio intervals and the complete lattice witnesses. The numerical certificate does not resolve the geometric hypotheses of earlier stages, and increasing precision alone cannot prove unrestricted irrationality.

## Next steps

Study the two independent periods through exact algebraic/transcendence methods and investigate whether there is an a priori bound on the height of a hypothetical rational class. In parallel, verify the numerical pipeline in a full checkout and consider exact local obstructions for the square-norm (rational splitting) case. An a priori height bound would make a finite exclusion decisive; none is currently known here. Conditional primitive Hodge-rank ranges remain 1200..1201 and 1290..1291, with the last invariant block unresolved. No proof of the general Hodge conjecture or priority claim.
