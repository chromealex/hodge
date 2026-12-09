# PROOF-AR23 — Prime-power term and shared-exponent normal form

## 1. Statement and scope

Consider a hypothetical primitive Beal triple with all three bases nonunit and exponents >=3. Suppose one powered term is P^r, where P is prime and r>=3, and write the other two powered terms as A^p,B^q, p,q>=3. Let k=gcd(p,q). The following are unconditional necessary conditions, with no minimal-height assumption.

- If P=2, then k=1 in either additive orientation.
- If P is odd and P^r=A^p+B^q, then k is a power of two (allowing 1). If k>1, P=1 mod 8 whenever r is odd; and if r is even then k<=2.
- If P is odd and P^r=|A^p-B^q|, then either k=1 or k is an odd prime dividing P-1 and not dividing r. In the latter case the common kth-power roots of the two terms are consecutive integers. If both residual exponents p/k,q/k exceed 1, the roots must be 8 and 9. In that case k!=3 and the only remaining shape is 9^k-8^k=P^r with k>=5 an odd prime.
These are restrictions on the original equation itself, not just on a descent transformation. They do not prove that the remaining cases are empty.

## 2. Preliminary odd-prime support lemma

Let U>V>=1 be coprime integers and ell an odd prime. Both positive expressions U^ell-V^ell and U^ell+V^ell factor as (U-V)Q_minus and (U+V)Q_plus respectively. The quotients are integers, each >ell for U>V>=1 and ell>=3. For the difference this follows from the sum of ell positive monomials, each >=1 and at least one >1. For the sum use
 (U^ell+V^ell)/(U+V) >= U^ell/(U+V) > U^(ell-1)/2.
For U>=3 this is >ell for all odd ell>=3. For U=2,V=1 the quotient is (2^ell+1)/3, which equals ell only at ell=3 and exceeds ell for ell>=5. In that exceptional case U+V=3,Q_plus=3, giving 2^3+1^3=9. We will apply the sum lemma only to U,V>1, so that exception is excluded. No equality or bound is asserted for U=V=1.

Modulo U±V the corresponding quotient is ell times a unit; thus any common prime of U±V and its quotient is ell. If ell divides U±V, odd-prime LTE gives valuation exactly 1 in the quotient. Therefore for U,V>1, if the whole expression is a power of a single prime P, the first factor U±V must equal 1: otherwise both factors would be positive powers of P, P=ell, and the quotient would equal ell, contradiction. In the sum case U+V>1, so no odd common exponent is possible. In the difference case U-V=1 is necessary.

For the difference conclusion the same proof applies when V=1, but our Beal premises already imply both roots exceed 1. These are standard factorization/LTE arguments.

## 3. P=2, both orientations

Primitivity means both other powered terms are odd. If P^r is their sum, an odd prime ell dividing k is impossible by section 2. If 2 divides k, the two terms are odd squares, whose sum is 2 mod 8, inconsistent with r>=3. Thus k=1.

If P^r is their difference and an odd prime ell divides k, extract the ellth roots U>V>1. Both are odd, so U-V is even and cannot equal 1, contrary to section 2. If 2 divides k, extract square roots U>V>1. Since p,q are even and >=3, both U,V are nontrivial integer powers (residual exponents at least two). Then
 (U-V)(U+V)=2^r.
Both factors are even, gcd(U-V,U+V)=2 since U,V are coprime, and U+V>U-V. Consequently U-V=2 and U+V=2^(r-1), so
 U=2^(r-2)+1, V=2^(r-2)-1.
For r=3 the root V=1 is impossible. For r>=4, U and 2^(r-2) are consecutive nontrivial perfect powers. Mihailescu's theorem forces U=9 and 2^(r-2)=8, whence V=7, not a perfect power. Contradiction. Thus k=1.

## 4. Odd P, sum orientation

Any odd prime ell dividing k gives a forbidden sum as in section 2. Hence k is a power of two. If k>1, both powered terms are squares, and exactly one is even because P^r is odd. The even term is divisible by 8 because its Beal exponent is >=3; the other is an odd square, hence 1 mod8. Thus P^r=1 mod8, which implies P=1 mod8 when r is odd because every unit modulo 8 has square 1. If r is even and 4 divides k, this would yield a primitive positive solution to u^4+v^4=w^2, excluded by Fermat's classical right-triangle theorem. Thus k<=2 when r is even. This does not exclude k=2 or k a larger power of two with r odd.

## 5. Odd P, difference orientation

If 2 divides k, the extracted square roots U>V>1 are coprime and of opposite parity, and both are nontrivial perfect powers as in section 3. The factors U-V and U+V are positive coprime odd integers, with product P^r. Necessarily U-V=1. Mihailescu forces U=9,V=8, but the difference of their squares is 17, not a power with exponent >=3. Thus k is odd.

If k>1, take any prime ell|k. The extracted ellth-power roots U,V are consecutive by section 2. If k is composite then k/ell>=3 and U,V would themselves be both exact (k/ell)th powers. They cannot be consecutive by Fermat's Last Theorem applied to V^(k/ell)+1=U^(k/ell). Equivalently Mihailescu excludes consecutive nontrivial powers with a common odd exponent >=3. Therefore k=ell is prime. Because U-V=1, neither root is divisible by P and U/V modulo P has exact order k: its kth power is 1, but it is not 1. Thus k|P-1 (and P odd implies 2k|P-1). Also k cannot divide r by Fermat's Last Theorem applied to V^k+(P^(r/k))^k=U^k.

If p/k and q/k both exceed 1, U,V are consecutive nontrivial perfect powers and therefore 9,8. The case k=3 yields 9^3-8^3=217=7*31, not a prime power. This leaves 9^k-8^k=P^r with prime k>=5, r>=3, k not dividing r, and 2k|P-1. No general exclusion of that remaining exponential equation is asserted. If one residual exponent equals 1, the consecutive-root restriction alone does not force the pair 8,9.

## 6. Literature and scope audit

Classical inputs: Mihailescu's theorem (P. Mihailescu, On consecutive integer powers, lecture overview https://www.math.kth.se/4ecm/program/mihailescu.pdf; T. Metsankyla, Catalan's conjecture: another old Diophantine problem solved, Bull AMS 41 (2004), 43–57, DOI 10.1090/S0273-0979-03-00993-5); Fermat's Last Theorem and the classical fourth-power case; elementary odd-prime LTE and factorization, as in AR06 and AR15. Actual preliminary web search on 2026-12-09 for Beal prime-power sum, common exponent factorization and Catalan's theorem returned related standard results. The combined orientation-dependent prime-power normal form is recorded as PRIORITY UNRESOLVED; its elementary constituent arguments are classical, and no scientific priority is asserted. No exhaustive literature audit or independent review. This is not a new unconditional exclusion of an exponent signature without the prime-power term restriction. No universal descent or Beal proof. In particular P=2 with coprime p,q remains unresolved, and arbitrary odd-prime-power terms with coprime other exponents remain unresolved. Mac BNF untouched.

Reproduce node beal-search/verifyAR23.mjs. Exact BigInt tests check quotient valuations and elementary shape implications on bounded synthetic data, not the deep cited theorems or actual Beal counterexamples.
