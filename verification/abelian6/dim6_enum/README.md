# Machine enumeration of mixed exceptional Hodge classes on non-simple abelian sixfolds

    python3 enum6.py          # needs GAP (apt install gap); ~10 min; writes enum6_results.json
    python3 classify_hits.py  # Weil structures (K inside all fields, K-signature (3,3)), odd K-factor => Lemma R

Model: only type IV factors can produce classes not coming from proper sub-products. Factors: non-CM type IV
B-factors (K-type rank 3,4,5; quartic CM L rank 2 with signatures (2,0),(1,1)) and simple CM factors of dim 1,2,3
(primitive CM types), multiplicities, total dim 6, at least one B. Galois data = all subgroups G of the
block-stabiliser in the centraliser of c (GAP, up to conjugacy) transitive on each block. Hg = SL(U_sigma) parts .
torus spanned by the G-orbit of nu_sigma = (p_sigma - q_sigma)/m. Engine: ../hodge_engine.py (exact mod p).

Result (2026-12-11): 1,566 cases (after the primitivity filter), hits only of two kinds:
* [6,2] new classes = Weil classes for an imaginary quadratic K contained in all factor fields, K-signature (3,3);
  in every hit some K-stable factor has odd dimension (E or the B-factor) => Lemma R => split => Markman.
  Configurations: B3 x B3', B3 x CM3, B4K x E x E', B4K x E^2, B5 x E, B4L x E x E', B4L x E^2.
* O3 ([4,4],[6,4],[8,4]): B4L x E_K x E_K' (L = KK' biquadratic) and B4L x S, S simple CM surface:
  L cyclic (C4, S with CM by L) or L non-Galois (D4, S with CM by the REFLEX field of L) -- D4 is new.
No other configuration (in particular B4K x S with S simple: none; B3 x CM3 non-Weil: only with non-primitive types).
