// Fast supercongruence lattice scan.
// stdin: line1: K r lo  (K = number of primes, r = upper bound |z0|, lo = lower bound)
//        then for each prime: p, then 3 lines of p integers: n^k b_n mod p^2, k=0,1,2
//        then: nN, list of numerators; nD, list of denominators (sorted asc)
// stdout: hits "num den a b c score"
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
#ifndef DEG
#define DEG 2
#endif
#ifndef EXP
#define EXP 2
#endif
#define D (DEG+1)
#ifndef MINUSED
#define MINUSED 6
#endif
typedef __int128 i128;
typedef long long ll;
static int K; static ll P[32]; static ll *C[32][D];
static ll gcdll(ll a, ll b){ if(a<0)a=-a; if(b<0)b=-b; while(b){ll t=a%b;a=b;b=t;} return a;}
static ll modinv(ll a, ll m){ ll g=m,x=0,x1=1,a1=a%m; if(a1<0)a1+=m; ll b=a1; ll g0=m; ll s0=1,s1=0; // ext gcd on (b,g0)
  ll r0=b,r1=g0; s0=1;s1=0; while(r1){ ll q=r0/r1; ll t=r0-q*r1; r0=r1; r1=t; t=s0-q*s1; s0=s1; s1=t;} if(r0!=1) return -1; s0%=m; if(s0<0)s0+=m; (void)g;(void)x;(void)x1; return s0; }
static i128 iabs(i128 a){return a<0?-a:a;}
static long double ld(i128 a){return (long double)a;}
// LLL on 3 vectors of dimension 3, int128
static void lllD(i128 B[D][D]){
  int k=1; int iter=0;
  while(k<D && iter<5000){ iter++;
    long double bs[D][D], mu[D][D], Bn[D];
    for(int i=0;i<D;i++){ for(int t=0;t<D;t++) bs[i][t]=ld(B[i][t]);
      for(int j=0;j<i;j++){ long double d=0; for(int t=0;t<D;t++) d+=ld(B[i][t])*bs[j][t]; mu[i][j]=d/Bn[j]; for(int t=0;t<D;t++) bs[i][t]-=mu[i][j]*bs[j][t]; }
      Bn[i]=0; for(int t=0;t<D;t++) Bn[i]+=bs[i][t]*bs[i][t]; }
    int changed=0;
    for(int j=k-1;j>=0;j--){ long double m=roundl(mu[k][j]); if(m!=0){ i128 mi=(i128)m; for(int t=0;t<D;t++) B[k][t]-=mi*B[j][t]; changed=1; for(int jj=0;jj<=j;jj++) mu[k][jj]-= m*(jj==j?1.0L:mu[j][jj]); } }
    if(changed) continue;
    if(Bn[k] < (0.75L - mu[k][k-1]*mu[k][k-1])*Bn[k-1]){ for(int t=0;t<D;t++){ i128 tmp=B[k][t]; B[k][t]=B[k-1][t]; B[k-1][t]=tmp;} k = k>1? k-1:1; }
    else k++;
  }
}
int main(int argc, char**argv){
  long double r, lo; if(scanf("%d %Lf %Lf",&K,&r,&lo)!=3) return 1;
  for(int i=0;i<K;i++){ scanf("%lld",&P[i]); for(int k=0;k<D;k++){ C[i][k]=malloc(sizeof(ll)*P[i]); for(ll n=0;n<P[i];n++) scanf("%lld",&C[i][k][n]); } }
  FILE*fn=fopen(argv[2],"r"); int nN,nD; fscanf(fn,"%d",&nN); ll *Nu=malloc(sizeof(ll)*nN); for(int i=0;i<nN;i++) fscanf(fn,"%lld",&Nu[i]); fclose(fn);
  FILE*fd=fopen(argv[3],"r"); fscanf(fd,"%d",&nD); ll *De=malloc(sizeof(ll)*nD); for(int i=0;i<nD;i++) fscanf(fd,"%lld",&De[i]); fclose(fd);
  double thr = argc>1? atof(argv[1]) : 0.6;
  long long tested=0;
  for(int a=0;a<nN;a++){ ll n=Nu[a];
    for(int b=0;b<nD;b++){ ll d=De[b]; long double v=(long double)n/(long double)d; if(v>r) continue; if(v<lo) break; if(gcdll(n,d)!=1) continue;
      for(int sg=-1; sg<=1; sg+=2){ ll num=sg*n;
        i128 N=1; i128 UU[D]; for(int k=0;k<D;k++) UU[k]=0; int used=0;
        for(int i=0;i<K;i++){ ll p=P[i], M=p; for(int e=1;e<EXP;e++) M*=p; if(n%p==0 || d%p==0) continue;
          ll nm=((num%M)+M)%M, dm=d%M; ll z=(ll)((i128)nm*modinv(dm,M)%M);
          ll S[D]; for(int k=0;k<D;k++){ ll acc=0; const ll *ck=C[i][k]; for(ll t=p-1;t>=0;t--){ acc=(ll)(((i128)acc*z+ck[t])%M);} S[k]=acc; }
          if(S[0]%p==0) continue;
          ll inv=modinv(S[0],M); ll Nm=(ll)(N%M); ll Ni=modinv(Nm,M);
          for(int k=1;k<D;k++){ ll u=(ll)((i128)((M-S[k])%M)*inv%M); ll t=(ll)(((i128)((u-(ll)(UU[k]%M))%M+M)%M*Ni)%M); UU[k]+=N*t; }
          N*=M; used++;
        }
        tested++;
        if(used<MINUSED) continue;
        i128 B[D][D]; for(int x=0;x<D;x++) for(int y=0;y<D;y++) B[x][y]=0; B[0][0]=N; for(int k=1;k<D;k++){ B[k][0]=UU[k]; B[k][k]=1; }
        lllD(B);
        // shortest row
        long double best=1e300; int bi=0; for(int i=0;i<D;i++){ long double m=0; for(int t=0;t<D;t++){ long double x=fabsl(ld(B[i][t])); if(x>m)m=x;} if(m<best){best=m;bi=i;} }
        long double sc=logl(best>1?best:1)/(logl(ld(N))/(long double)D);
        if(sc<thr){ printf("%lld %lld", num, d); for(int t=0;t<D;t++) printf(" %lld",(ll)B[bi][t]); printf(" %.3Lf %d\n", sc, used); }
      }
    }
  }
  fprintf(stderr,"tested %lld\n",tested);
  return 0;
}
