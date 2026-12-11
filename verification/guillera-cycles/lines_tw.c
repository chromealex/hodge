// Count F_p-lines on X: sum x_i^6 = c * prod x_i (c = 6 psi) in P^5, not contained in a coordinate hyperplane.
// Line L not in {x5=0}: L = {sP+Q}, P in X cap {x5=0} (Fermat 3-fold), Q with q5=1, q_j=0 (j = first nonzero of P).
// usage: lines p cnum cden [dump]
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
typedef int64_t ll;
static ll p;
static ll md(ll a){a%=p; return a<0?a+p:a;}
static ll pw(ll a,ll e){ll r=1;a=md(a);while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;}
static ll inv(ll a){return pw(a,p-2);}
static ll c; static ll SG=1; static ll P[5]; static ll Q[5]; static ll P5[5][7]; // powers of p_i
static ll binom[7]={1,6,15,20,15,6,1};
// compute A_k k=0..5 of f(sP+Q)
static void coeffs(ll *A){
  ll e[6]={1,0,0,0,0,0}; // poly in s: prod (s p_i + q_i)
  for(int i=0;i<5;i++){ for(int k=5;k>=0;k--){ ll v=e[k]*Q[i]; if(k>0) v+=e[k-1]*P[i]; e[k]=v%p; } }
  for(int k=0;k<=5;k++){
    ll s=0; ll qp; 
    for(int i=0;i<5;i++){ qp=pw(Q[i],6-k); s+= binom[k]*P5[i][k]%p*qp%p; }
    if(k==0) s+=SG;
    s-= c*e[k]%p; A[k]=md(s);
  }
}
static ll A4at(){ll A[6];coeffs(A);return A[4];}
static ll *sqrtt;
int main(int argc,char**argv){
  p=atoll(argv[1]); ll cn=atoll(argv[2]), cd=atoll(argv[3]); int dump=argc>5; SG=argc>4?atoll(argv[4]):1;
  c=md(cn)*inv(md(cd))%p;
  sqrtt=malloc(sizeof(ll)*p); for(ll i=0;i<p;i++) sqrtt[i]=-1; for(ll i=0;i<p;i++) sqrtt[i*i%p]=i;
  ll i6=inv(6);
  ll nlines=0, npts=0;
  ll x[5];
  // projective points of P^4: first nonzero coord =1
  for(int j=0;j<5;j++){
    // x[j]=1, x[<j]=0, x[>j] free
    int nf=4-j; ll tot=1; for(int t=0;t<nf;t++) tot*=p;
    for(ll idx=0;idx<tot;idx++){
      ll r=idx; for(int t=0;t<5;t++) x[t]=0; x[j]=1; for(int t=j+1;t<5;t++){x[t]=r%p;r/=p;}
      ll s=0; for(int t=0;t<5;t++){ ll a=x[t]*x[t]%p; s+=a*a%p*a%p;} if(s%p) continue;
      npts++;
      for(int t=0;t<5;t++){P[t]=x[t]; P5[t][0]=1; for(int k=1;k<7;k++) P5[t][k]=P5[t][k-1]*P[t]%p;}
      // free vars: all i!=j. Linear A5: sum 6 p_i^5 q_i - c prod p_i = 0
      ll prodp=1; for(int t=0;t<5;t++) prodp=prodp*P[t]%p;
      int w=-1; for(int t=0;t<5;t++) if(t!=j && P[t]){w=t;break;}
      int fr[3],nfr=0; for(int t=0;t<5;t++) if(t!=j&&t!=w) fr[nfr++]=t;
      // fr[0],fr[1] looped, fr[2]=z solved by quadratic A4
      for(ll u=0;u<p;u++) for(ll v=0;v<p;v++){
        Q[j]=0; Q[fr[0]]=u; Q[fr[1]]=v;
        ll zs[3]; int nz=0; ll q2[3];
        for(int zz=0;zz<3;zz++){ Q[fr[2]]=zz;
          // solve w
          ll rhs=md(c*prodp%p*i6%p); for(int t=0;t<5;t++) if(t!=w) rhs=md(rhs-P5[t][5]*Q[t]%p);
          Q[w]=rhs*inv(P5[w][5])%p; q2[zz]=A4at(); }
        // quadratic a z^2 + b z + d through values at 0,1,2
        ll d0=q2[0], a=md((q2[2]-2*q2[1]+q2[0])*inv(2)), b=md(q2[1]-q2[0]-a);
        int all=0;
        if(a){ ll disc=md(b*b-4*a*d0); if(sqrtt[disc]>=0){ ll sq=sqrtt[disc]; ll i2a=inv(2*a); zs[nz++]=md((-b+sq)*i2a); if(sq) zs[nz++]=md((-b-sq)*i2a);} }
        else if(b){ zs[nz++]=md(-d0*inv(b)); }
        else if(d0==0) all=1;
        ll zlim = all? p : nz;
        for(ll k=0;k<zlim;k++){ ll z= all? k: zs[k]; Q[fr[2]]=z;
          ll rhs=md(c*prodp%p*i6%p); for(int t=0;t<5;t++) if(t!=w) rhs=md(rhs-P5[t][5]*Q[t]%p);
          Q[w]=rhs*inv(P5[w][5])%p;
          ll A[6]; coeffs(A); int ok=1; for(int k2=0;k2<=5;k2++) if(A[k2]){ok=0;break;}
          if(!ok) continue;
          int incoord=0; for(int t=0;t<5;t++) if(P[t]==0&&Q[t]==0) incoord=1;
          if(incoord) continue;
          nlines++;
          if(dump){ printf("L"); for(int t=0;t<5;t++) printf(" %ld",P[t]); printf(" 0 |"); for(int t=0;t<5;t++) printf(" %ld",Q[t]); printf(" 1\n"); }
        }
      }
    }
  }
  printf("p=%ld c=%ld fermat3pts=%ld lines=%ld\n",p,c,npts,nlines);
  return 0;
}
