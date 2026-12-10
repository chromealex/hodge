// Fast supercongruence lattice scan.
// stdin: line1: K r lo  (K = number of primes, r = upper bound |z0|, lo = lower bound)
//        then for each prime: p, then 3 lines of p integers: n^k b_n mod p^2, k=0,1,2
//        then: nN, list of numerators; nD, list of denominators (sorted asc)
// stdout: hits "num den a b c score"
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
typedef __int128 i128;
typedef long long ll;
static int K; static ll P[32]; static ll *C[32][3];
static ll gcdll(ll a, ll b){ if(a<0)a=-a; if(b<0)b=-b; while(b){ll t=a%b;a=b;b=t;} return a;}
static ll modinv(ll a, ll m){ ll g=m,x=0,x1=1,a1=a%m; if(a1<0)a1+=m; ll b=a1; ll g0=m; ll s0=1,s1=0; // ext gcd on (b,g0)
  ll r0=b,r1=g0; s0=1;s1=0; while(r1){ ll q=r0/r1; ll t=r0-q*r1; r0=r1; r1=t; t=s0-q*s1; s0=s1; s1=t;} if(r0!=1) return -1; s0%=m; if(s0<0)s0+=m; (void)g;(void)x;(void)x1; return s0; }
static i128 iabs(i128 a){return a<0?-a:a;}
static long double ld(i128 a){return (long double)a;}
// LLL on 3 vectors of dimension 3, int128
static void lll3(i128 B[3][3]){
  int k=1; int iter=0;
  while(k<3 && iter<2000){ iter++;
    long double bs[3][3], mu[3][3], Bn[3];
    for(int i=0;i<3;i++){ for(int t=0;t<3;t++) bs[i][t]=ld(B[i][t]);
      for(int j=0;j<i;j++){ long double d=0; for(int t=0;t<3;t++) d+=ld(B[i][t])*bs[j][t]; mu[i][j]=d/Bn[j]; for(int t=0;t<3;t++) bs[i][t]-=mu[i][j]*bs[j][t]; }
      Bn[i]=0; for(int t=0;t<3;t++) Bn[i]+=bs[i][t]*bs[i][t]; }
    // size reduce b_k
    int changed=0;
    for(int j=k-1;j>=0;j--){ long double m=roundl(mu[k][j]); if(m!=0){ i128 mi=(i128)m; for(int t=0;t<3;t++) B[k][t]-=mi*B[j][t]; changed=1; for(int jj=0;jj<=j;jj++) mu[k][jj]-= m*(jj==j?1.0L:mu[j][jj]); } }
    if(changed){ continue; }
    if(Bn[k] < (0.75L - mu[k][k-1]*mu[k][k-1])*Bn[k-1]){ for(int t=0;t<3;t++){ i128 tmp=B[k][t]; B[k][t]=B[k-1][t]; B[k-1][t]=tmp;} k = k>1? k-1:1; }
    else k++;
  }
}
int main(int argc, char**argv){
  long double r, lo; if(scanf("%d %Lf %Lf",&K,&r,&lo)!=3) return 1;
  for(int i=0;i<K;i++){ scanf("%lld",&P[i]); for(int k=0;k<3;k++){ C[i][k]=malloc(sizeof(ll)*P[i]); for(ll n=0;n<P[i];n++) scanf("%lld",&C[i][k][n]); } }
  FILE*fn=fopen(argv[2],"r"); int nN,nD; fscanf(fn,"%d",&nN); ll *Nu=malloc(sizeof(ll)*nN); for(int i=0;i<nN;i++) fscanf(fn,"%lld",&Nu[i]); fclose(fn);
  FILE*fd=fopen(argv[3],"r"); fscanf(fd,"%d",&nD); ll *De=malloc(sizeof(ll)*nD); for(int i=0;i<nD;i++) fscanf(fd,"%lld",&De[i]); fclose(fd);
  double thr = argc>1? atof(argv[1]) : 0.6;
  long long tested=0;
  for(int a=0;a<nN;a++){ ll n=Nu[a];
    for(int b=0;b<nD;b++){ ll d=De[b]; long double v=(long double)n/(long double)d; if(v>r) continue; if(v<lo) break; if(gcdll(n,d)!=1) continue;
      for(int sg=-1; sg<=1; sg+=2){ ll num=sg*n;
        i128 N=1, U=0, W=0; int used=0;
        for(int i=0;i<K;i++){ ll p=P[i], M=p*p; if(n%p==0 || d%p==0) continue;
          ll nm=((num%M)+M)%M, dm=d%M; ll z=(ll)((i128)nm*modinv(dm,M)%M);
          ll S[3]; { ll a0=0,a1=0,a2=0; const ll *c0=C[i][0],*c1=C[i][1],*c2=C[i][2]; for(ll t=p-1;t>=0;t--){ a0=(a0*z+c0[t])%M; a1=(a1*z+c1[t])%M; a2=(a2*z+c2[t])%M; } S[0]=a0;S[1]=a1;S[2]=a2; }
          if(S[0]%p==0) continue;
          ll inv=modinv(S[0],M); ll u=(ll)((i128)(M-S[1])%M*inv%M), w=(ll)((i128)(M-S[2])%M*inv%M);
          ll Nm=(ll)(N%M); ll Ni=modinv(Nm,M);
          ll t=(ll)(((i128)((u-(ll)(U%M))%M+M)%M*Ni)%M); U+=N*t;
          t=(ll)(((i128)((w-(ll)(W%M))%M+M)%M*Ni)%M); W+=N*t;
          N*=M; used++;
        }
        tested++;
        if(used<6) continue;
        i128 B[3][3]={{N,0,0},{U,1,0},{W,0,1}};
        lll3(B);
        // shortest row
        long double best=1e300; int bi=0; for(int i=0;i<3;i++){ long double m=0; for(int t=0;t<3;t++){ long double x=fabsl(ld(B[i][t])); if(x>m)m=x;} if(m<best){best=m;bi=i;} }
        long double sc=logl(best>1?best:1)/(logl(ld(N))/3.0L);
        if(sc<thr) printf("%lld %lld %lld %lld %lld %.3Lf %d\n", num, d, (ll)B[bi][0],(ll)B[bi][1],(ll)B[bi][2], sc, used);
      }
    }
  }
  fprintf(stderr,"tested %lld\n",tested);
  return 0;
}
