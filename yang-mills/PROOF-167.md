# Stage 167 — exact retained-action Hessian and surviving transverse dispersion

Scope: actual finite periodic four-dimensional SU(2) Wilson law at beta>0, with Stage166's staggered plaquette-independent reservoir F. Spatial periods are multiples of even b>=8 and >=2b, even temporal circumference >=4. Compute the exact Hessian of the UNCONDITIONED retained negative log density at identity at every beta, identify its complete kernel and bound its positive spectrum. Show explicit transverse eigenmodes unaffected by elimination. This is not a spectral estimate of the physical transfer or the constrained all-good effective law. Independent review required.

## 1. Exact single-reservoir stiffness

Write d_1 for the ordinary signed lattice curl on one-cochains in counting Euclidean norm (one component per positive link and one per positive plaquette). Color components are independent in the identity Hessian. The original spatial and temporal Wilson action defect has Hessian H_0=d_1^*d_1 at identity before multiplication by beta. Let R denote the complement of the deleted F. In the block matrix of H_0, the F,F block equals 6 I_F: every link belongs to six plaquettes and no plaquette contains two selected links. Thus define the exact free quadratic Schur form on retained tangents a by
    Q_S(a)=min_z ||d_1(a,z)||²
          = <a,[H_RR-H_RF H_FF^-1 H_FR]a>.
The minimization uses all deleted link tangents, not a projection onto a physical transfer subspace.

Split Q_S=D(a)+I(a), where D sums squared linear curls on untouched plaquettes. Each selected e contributes separately to I. To see the exact structure of the induced density, orient each incident face so its half trace is q_e dot A_p(Z) for some unit quaternion A_p (the staple in that orientation), with fixed retained fields Z. At identity A_p=I. For the retained geodesic Z(s)=exp(s a), let v_p=A_p'(0), an imaginary quaternion. The linear curl of the face is, up to its orientation sign, z_e-v_p when the deleted variable varies by exp(s z_e). Therefore
    I_e(a)=min_z sum_(p incident e)|z-v_p|²
          =sum_p |v_p-vbar|², vbar=(1/6)sum_p v_p.
The full log density from Stage166 is L(Z)=beta sum_(untouched p)s_p(Z)+sum_e log z(beta |sum_p A_p(Z)|), with z(H)=integral exp(H Re q)dHaar(q). This is the ACTUAL integral over F. No approximation in beta.

Set B(s)=sum_p A_p(Z(s)), B(0)=6I. Unit norm of each staple gives Re A_p''(0)=-|v_p|²; B'(0) is imaginary. Differentiating the ordinary norm at s=0 yields
    (|B|)'(0)=0,
    (|B|)''(0)= -sum_p |v_p|²+|sum_p v_p|²/6=-I_e(a).
Define r_beta=z'(6 beta)/z(6 beta). It is the true fundamental tilted-Haar coefficient r_1(6 beta) of Stage103, positive for beta>0 (pair scalar values x and -x in the Haar density), strictly less than one (the density is positive on the whole group). Differentiating -log z(beta |B(s)|) twice gives exactly beta r_beta I_e(a); the z'' term drops because the first derivative of the norm is zero. Similarly an untouched term contributes beta times its squared curl. Thus for the Hessian H_eff of -L,
    <a,H_eff a>=beta [D(a)+r_beta I(a)].                (1)
In particular
    beta r_beta Q_S(a)<=<a,H_eff a><=beta Q_S(a).
These inequalities are exact at every beta>0, not only an asymptotic Laplace result. Also r_beta tends to one as beta->infinity: for any fixed epsilon>0 the probability of Re q<=1-epsilon under the tilted law is bounded by the reciprocal Haar mass of the cap Re q>1-epsilon/2 times exp(-3 beta epsilon); then use boundedness of Re q. No rate uniform for growing block sizes is needed for this scalar limit.

## 2. Kernel and lower on positive quadratic eigenvalues

Since D,I>=0 and r_beta>0, the kernel of H_eff is precisely the set of retained a which admit a full extension with zero curl. On a finite periodic cubical lattice the closed one-cochains are exactly a periodic gradient plus a constant one-cochain per direction. One direct proof is the Fourier identity
    ||d_1 v||²+||d_0^*v||²=sum_k Lambda(k)||v(k)||²,
    Lambda(k)=sum_(mu=1)^4 4 sin²(k_mu/2).
At nonzero momentum zero curl implies v lies on the gradient line, at zero momentum all directions are constant. Consequently ker H_eff consists of the restrictions to R of these full closed cochains, no extra flat quadratic directions induced by this elimination.

Let a be orthogonal in counting retained norm to this restricted kernel. For any full extension v=(a,z) and any full closed cochain c, ||v-c||²>=||a-c_R||²>=||a||². Orthogonal Fourier projection off the full closed subspace and the exact Hodge identity imply
    ||d_1 v||² >= lambda_min dist(v,ker d_1)²,
    lambda_min=4 sin²(pi/L_max),
where L_max is the largest of the four fine periods. Minimizing over z and using (1) gives
    <a,H_eff a> >= beta r_beta lambda_min ||a||²
                 >=16 beta r_beta ||a||²/L_max².        (2)
This is a finite-volume bound on the positive eigenvalues of the actual retained ACTION Hessian, after removing its exact kernel. It is not a uniform physical mass. No assumption of an invertible Hessian on the full retained space is made.

## 3. Exact long-wavelength transverse modes survive

The selected links all have direction x. Choose a retained cochain with only y-directed components a_y(x,y,z,t)=f(z) J for a fixed imaginary color J, independent of x,y,t; all other components zero, including the deleted links when extended by zero. Choose f(z)=cos(2pi z/L_z), or its sine. This is transverse (ordinary divergence zero) and orthogonal to every constant cochain. The only nonzero full curls are yz plaquettes, none of which contain selected links. In particular every v_p for every reservoir is zero. Therefore I(a)=0, and its bilinear form with any other retained cochain is zero, because I is a sum of squares. On the untouched plaquettes the polarization identity gives the same bilinear form against any retained test as the full curl squared, since the incident-face curls of a vanish. The full Hodge identity yields the exact eigenvector equation H_0 a=4 sin²(pi/L_z) a on the complete link space. Restricting to retained links in (1), we obtain
    H_eff a=4 beta sin²(pi/L_z) a.                     (3)
The wave is nonzero and orthogonal to the restricted kernel: its retained components are the same as its full components, so its full gradient/harmonic orthogonality also proves the restricted claim. One may use the analogous time-dependent wave a_y=f(t) J on yt plaquettes, likewise untouched; this is a Euclidean action statement, not the physical energy of a time-dependent trial state. When z or t is a longest axis, (2)-(3) sandwich the least positive retained action Hessian eigenvalue between beta r_beta lambda_min and beta lambda_min. No assumption on b beyond the reservoir geometry is used in this sandwich.

For fixed beta, increasing L_z makes (3) tend to zero. At fixed physical spacing a_spacing its physical rescaling as a bare action stiffness is of order beta/(a_spacing L_z)^2. In particular there is no positive volume-independent bare transverse Hessian mass generated by this exact staggered elimination. This is a more explicit all-beta computation for the Stage166 action than the general Ward-identity limitation of Stage23. It does NOT mean that the interacting quantum theory is massless: a curvature Hessian at one classical configuration is not the physical transfer generator, and the statistical effects responsible for a nonperturbative mass are not determined by (1).

## 4. Rare-event correction and the collective problem

Stage166 bounds L_G-L modulo constants by a small weighted SUP norm of its local terms, not their derivatives. The indicators defining the removed regions need not yield an established uniform Hessian estimate. We do not differentiate that correction or claim the exact formula (1) for the all-good conditioned action. Small action correction alone is not a theorem about thermodynamic spectral stability. Nor does (2) give a nonlinear Poincare inequality: it is local at identity and only quadratic. The neutral collective posterior term of Stage165 and the full physical spectral bridge of Stage154 remain unproved.

The useful conclusion for the continuum route is that this exact local elimination preserves the long-wavelength transverse stiffness and does not create a classical local mass term. Trying to deduce a full physical gap from convexity of this identity Hessian would be insufficient. The next direction should seek a genuine interacting measure bound on collective, gauge-invariant physical correlations at physical separation, rather than a new refinement of identity Hessians. All Stage153 gates remain open. No continuum construction, running-scale theorem, all-group extension, novelty claim or formal proof verification.

## 5. Implementation

continuum-retained-hessian.mjs implements the quadratic Schur form with integer arithmetic: multiply the Hessian output by 6 times the supplied rational r denominator. Finite periodic geometry diagnostics check six incidences, exact gradient and harmonic kernel vectors, a transverse period-four cosine with eigenvalue 2 beta, and the quadratic Schur comparisons for a test cochain. The small diagnostic b=4 uses the same geometry but is not the stated b>=8 exclusion regime. The supplied scalar r in budget calculations is hypothetical unless independently certified. The analytic identity (1) is derived above, not verified by numerical integration. No physical spectrum is computed.
