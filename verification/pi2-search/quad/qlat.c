// Quadratic-field supercongruence scan. stdin:
// K r lo ; then K blocks: p s ; 3 lines of p ints (n^k b_n mod p^2)
// nU ; nU lines: k mult mval U_1..U_K   (U_i = unit part mod p_i^2 under root s_i; mval = |embedding value|)
// argv: thr numsfile densfile
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
typedef __int128 i128; typedef long long ll;
#define D 6
static int K; static ll P[40], S_[40]; static ll *C[40][3];
static ll modinv(ll a, ll m){ a%=m; if(a<0)a+=m; ll r0=a,r1=m,s0=1,s1=0; while(r1){ll q=r0/r1,t=r0-q*r1;r0=r1;r1=t;t=s0-q*s1;s0=s1;s1=t;} if(r0!=1) return -1; s0%=m; if(s0<0)s0+=m; return s0;}
static ll gcdll(ll a,ll b){ if(a<0)a=-a; while(b){ll t=a%b;a=b;b=t;} return a;}
static long double ld(i128 a){return (long double)a;}
static void lllD(i128 B[D][D]){
  int k=1,iter=0;
  while(k<D && iter<20000){ iter++;
    long double bs[D][D],mu[D][D],Bn[D];
    for(int i=0;i<D;i++){ for(int t=0;t<D;t++) bs[i][t]=ld(B[i][t]);
      for(int j=0;j<i;j++){ long double d=0; for(int t=0;t<D;t++) d+=ld(B[i][t])*bs[j][t]; mu[i][j]=d/Bn[j]; for(int t=0;t<D;t++) bs[i][t]-=mu[i][j]*bs[j][t]; }
      Bn[i]=0; for(int t=0;t<D;t++) Bn[i]+=bs[i][t]*bs[i][t]; }
    int ch=0;
    for(int j=k-1;j>=0;j--){ long double m=roundl(mu[k][j]); if(m!=0){ i128 mi=(i128)m; for(int t=0;t<D;t++) B[k][t]-=mi*B[j][t]; ch=1; for(int jj=0;jj<=j;jj++) mu[k][jj]-=m*(jj==j?1.0L:mu[j][jj]); } }
    if(ch) continue;
    if(Bn[k] < (0.75L-mu[k][k-1]*mu[k][k-1])*Bn[k-1]){ for(int t=0;t<D;t++){i128 x=B[k][t];B[k][t]=B[k-1][t];B[k-1][t]=x;} k=k>1?k-1:1; } else k++;
  }
}
int main(int argc,char**argv){
  long double r,lo; if(scanf("%d %Lf %Lf",&K,&r,&lo)!=3) return 1;
  for(int i=0;i<K;i++){ if(scanf("%lld %lld",&P[i],&S_[i])!=2) return 1; for(int k=0;k<3;k++){ C[i][k]=malloc(sizeof(ll)*P[i]); for(ll n=0;n<P[i];n++) if(scanf("%lld",&C[i][k][n])!=1) return 1; } }
  double thr=atof(argv[1]);
  FILE*fn=fopen(argv[2],"r"); int nN; if(fscanf(fn,"%d",&nN)!=1) return 1; ll*Nu=malloc(8*nN); for(int i=0;i<nN;i++) if(fscanf(fn,"%lld",&Nu[i])!=1) return 1; fclose(fn);
  FILE*fd=fopen(argv[3],"r"); int nD; if(fscanf(fd,"%d",&nD)!=1) return 1; ll*De=malloc(8*nD); for(int i=0;i<nD;i++) if(fscanf(fd,"%lld",&De[i])!=1) return 1; fclose(fd);
  int nU; if(scanf("%d",&nU)!=1) return 1; long long tested=0;
  for(int u=0;u<nU;u++){
    int kk; char mult[4]; long double mval; ll U[40];
    if(scanf("%d %3s %Lf",&kk,mult,&mval)!=3) return 1; for(int i=0;i<K;i++) if(scanf("%lld",&U[i])!=1) return 1;
    for(int a=0;a<nN;a++){ ll n=Nu[a];
      for(int b=0;b<nD;b++){ ll d=De[b]; long double v=mval*(long double)n/(long double)d; if(v>r) continue; if(v<lo) break; if(gcdll(n,d)!=1) continue;
        for(int sg=-1;sg<=1;sg+=2){
          i128 N=1; i128 UU[D]; for(int j=0;j<D;j++) UU[j]=0; int used=0;
          for(int i=0;i<K;i++){ ll p=P[i],M=p*p; if(n%p==0||d%p==0) continue;
            ll z=(ll)((i128)((sg*n)%M+M)%M*U[i]%M*modinv(d%M,M)%M);
            ll S[3]; for(int k=0;k<3;k++){ ll acc=0; const ll*c=C[i][k]; for(ll t=p-1;t>=0;t--) acc=(acc*z+c[t])%M; S[k]=acc; }
            if(S[0]%p==0) continue;
            ll s=S_[i]; ll row[D]={S[0], S[0]*s%M, S[1], S[1]*s%M, S[2], S[2]*s%M};
            ll inv=modinv(S[0],M); ll Ni=modinv((ll)(N%M),M);
            for(int j=1;j<D;j++){ ll c=(ll)((i128)((M-row[j])%M)*inv%M); ll t=(ll)((i128)(((c-(ll)(UU[j]%M))%M+M)%M)*Ni%M); UU[j]+=N*t; }
            N*=M; used++;
          }
          tested++;
          if(used<7) continue;
          if(getenv("EMIT")){ char buf[64]; printf("%d %s %lld %lld %d ",kk,mult,sg*n,d,used);
            for(int j=0;j<D;j++){ i128 v=(j==0?N:UU[j]); char t[50]; int l=0; if(v==0) t[l++]='0'; while(v>0){ t[l++]='0'+(int)(v%10); v/=10;} for(int q=l-1;q>=0;q--) putchar(t[q]); putchar(j==D-1?'\n':' '); } (void)buf; continue; }
          i128 B[D][D]; for(int x=0;x<D;x++)for(int y=0;y<D;y++)B[x][y]=0; B[0][0]=N; for(int j=1;j<D;j++){B[j][0]=UU[j];B[j][j]=1;}
          lllD(B);
          long double best=1e300; int bi=0; for(int i=0;i<D;i++){ long double m=0; for(int t=0;t<D;t++){ long double x=fabsl(ld(B[i][t])); if(x>m)m=x;} if(m<best){best=m;bi=i;} }
          long double sc=logl(best>1?best:1)/(logl(ld(N))/D);
          if(sc<thr){ printf("%d %s %lld %lld",kk,mult,sg*n,d); for(int t=0;t<D;t++) printf(" %lld",(ll)B[bi][t]); printf(" %.3Lf %d\n",sc,used); }
        }
      }
    }
  }
  fprintf(stderr,"tested %lld\n",tested); return 0;
}
