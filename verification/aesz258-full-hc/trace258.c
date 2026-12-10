/* Exact traces of Frobenius on V = H^1(P^1, j_*(F (x) phi_t^* G)) for the Schoen model of AESZ 258
   at t = t* = sqrt(2)/32 (z = t^2 = 1/512), p = 1 mod 8.
   E_mu : z w = mu (z^2+1)(w^2+1);  a(mu) = -sum_{z in P^1(F_q)} chi(z^2 - 4 mu^2 (z^2+1)^2)  (smooth fibres)
   S2 fibre over r is E_{mu(r)}, mu(r) = r/(1-4r).
   tr(F_q | V) = - sum_{s in P^1(F_q)} tr(F_q | (j_*W)_s), stalks:
     smooth x smooth: a1(s) a2(t/s);  split I_n x smooth: a(other);  s=0,inf (I_n x I_m split): 1+q.
   F_q = F_p[u]/(u^2-nr), elements a + b u, index a + b p.  Usage: trace258 p sign  (t = sign*sqrt2/32) */
#include <stdio.h>
#include <stdlib.h>
typedef long long ll;
static ll p, nr;
static ll md(ll a){a%=p; return a<0?a+p:a;}
static ll pw(ll a, ll e){ll r=1;a=md(a);while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;}
typedef struct {ll a,b;} E;
static E mk(ll a,ll b){E x={md(a),md(b)};return x;}
static E add(E x,E y){return mk(x.a+y.a,x.b+y.b);}
static E sub(E x,E y){return mk(x.a-y.a,x.b-y.b);}
static E mul(E x,E y){return mk(x.a*y.a%p+nr*(x.b*y.b%p), x.a*y.b%p+x.b*y.a%p);}
static ll norm(E x){return md(x.a*x.a - nr*(x.b*x.b%p));}
static E inv(E x){ll n=pw(norm(x),p-2); return mk(x.a*n, -x.b*n);}
static int iszero(E x){return x.a==0&&x.b==0;}
static int deg; /* 1: F_p, 2: F_p^2 */
static int *leg;
static int chi(E x){ if(deg==1) return leg[x.a]; return leg[norm(x)]; } /* quadratic char of F_q */
static ll q;
static E el(ll i){ return mk(i%p, i/p); }
static ll a_mu(E mu){ /* trace of F_q on H^1 of smooth E_mu */
  ll s=0; E one=mk(1,0), four=mk(4,0);
  E m2=mul(four,mul(mu,mu));
  for(ll i=0;i<q;i++){ E z=el(i); E z2=mul(z,z); E w=add(z2,one); E D=sub(z2, mul(m2,mul(w,w))); s+=chi(D);} 
  s+=chi(sub(mk(0,0),m2)); /* z = inf */
  return -s;
}
int main(int argc,char**argv){
  p=atoll(argv[1]); int sg=atoi(argv[2]); deg=atoi(argv[3]);
  leg=malloc(sizeof(int)*p); for(ll i=0;i<p;i++)leg[i]=-1; leg[0]=0; for(ll i=1;i<p;i++)leg[i*i%p]=1;
  for(nr=2;leg[nr]!=-1;nr++);
  q = (deg==1)?p:p*p;
  ll r2=-1; for(ll i=1;i<p;i++) if(i*i%p==2){r2=i;break;}
  if(r2<0){fprintf(stderr,"2 not a square\n");return 1;}
  E t=mk(sg*r2*pw(32,p-2),0);
  E one=mk(1,0), four=mk(4,0), q14=mk(pw(4,p-2),0), m14=mk(-pw(4,p-2),0);
  /* precompute a1 on all of F_q */
  ll *A=malloc(sizeof(ll)*q);
  for(ll i=0;i<q;i++){ E mu=el(i); if(iszero(mu)||(mu.a==q14.a&&mu.b==q14.b)||(mu.a==m14.a&&mu.b==m14.b)) {A[i]=1;continue;} A[i]=a_mu(mu);} /* singular split I_n: stalk trace 1 */
  ll tr=0;
  for(ll i=1;i<q;i++){ E s=el(i); E r=mul(t,inv(s));
    /* S2 fibre over r: mu(r) = r/(1-4r); r=1/4 -> mu=inf (I4, stalk 1) */
    E den=sub(one,mul(four,r)); ll a2;
    if(iszero(den)) a2=1; else { E mu=mul(r,inv(den)); a2=A[mu.a+mu.b*p]; }
    tr += A[s.a+s.b*p]*a2; }
  tr += 2*(1+q); /* s = 0, inf */
  printf("%lld %d %d %lld\n",p,sg,deg,-tr);
  return 0;
}
