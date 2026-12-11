// Fast version of cert.c: level-18496 Manin-symbol table for E34 built ONCE from the
// twisted level-32 symbols (B), then one continued fraction per a instead of 136.
#include "ms.h"
typedef __int128 L;
#define N 18496L
static int CHI[136];
static long kron136(long u){ if(u%2==0||u%17==0) return 0; long r=u%8; int s2=(r==1||r==7)?1:-1; long t=u%17,q=1; for(int i=0;i<8;i++) q=q*t%17; return s2*((q==1)?1:-1); }
static long B(long x,long M){ long s=0; for(long u=0;u<136;u++) if(CHI[u]) s+=CHI[u]*sym(x*136+u*M, M*136); return s; }
static long md(L a,long m){a%=m; if(a<0)a+=m; return (long)a;}
static long pw(long a,long e,long m){L r=1,b=md(a,m);while(e){if(e&1)r=r*b%m;b=b*b%m;e>>=1;}return (long)r;}
static long egcd(long a,long b,long*x,long*y){ if(!b){*x=1;*y=0;return a;} long x1,y1; long g=egcd(b,a%b,&x1,&y1); *x=y1; *y=x1-(a/b)*y1; return g;}
static long inv(long a,long m){ long x,y; egcd(md(a,m),m,&x,&y); return md(x,m);}
static int INV64[64], INV289[289];
static inline int idx_pp(long c,long d,long q,long pr,int*IV){ c=md(c,q); d=md(d,q);
  if(d%pr) return (int)((L)c*IV[d]%q); return (int)(q + (((L)d*IV[c]%q)/pr)); }
static inline int idx(long c,long d){ return idx_pp(c,d,64,2,INV64)*306 + idx_pp(c,d,289,17,INV289); }
static int TN[29376]; static char HAVE[29376];
// level-N analogue of sym(): s = - sum T[q_k, eps q_{k-1}]
static long symN(long a,long b){ long q=a/b, r=a%b; if(r<0){r+=b;q--;}
  long pm1=1,qm1=0,p0=q,q0=1; long s=0;
  for(;;){ long det=p0*qm1-pm1*q0; long c=q0,d=(det==1)?qm1:-qm1; s-=TN[idx(c,d)];
    if(r==0)break; long na=b,nb=r; q=na/nb; r=na%nb; b=nb; long p1=q*p0+pm1,q1=q*q0+qm1; pm1=p0;qm1=q0;p0=p1;q0=q1; }
  return s; }
static long F(long x,long y){ if(y==0) return 0; return B(x,y); } // {oo -> x/y} (twisted), F(oo)=0
static void build(void){
  for(int i=1;i<64;i+=2) INV64[i]=(int)inv(i,64); for(int i=1;i<289;i++) if(i%17) INV289[i]=(int)inv(i,289);
  // enumerate (c,d) with gcd=1 until all 29376 classes are filled
  int got=0;
  for(long c=0; got<29376 && c<4*N; c++) for(long d=(c==0?1:0); d<2*N && got<29376; d++){
    long x,y; if(egcd(c,d,&x,&y)!=1) continue; // x c + y d = 1
    int k=idx(c,d); if(HAVE[k]) continue;
    // g=[a b; c d], ad-bc=1: a=y, b=-x
    long a=y, b=-x;
    // value s.t. symN reproduces sym-convention; path between b/d and a/c. sign fixed by test
    TN[k]=(int)(F(b,d)-F(a,c)); HAVE[k]=1; got++; }
  if(got!=29376){fprintf(stderr,"table incomplete %d\n",got);exit(1);}
}

int main(int argc,char**argv){
  load_tab("tab32.txt"); for(int u=0;u<136;u++)CHI[u]=kron136(u); build();
  long p=atol(argv[1]);
  for(int ai=2; ai<argc; ai++){ long r=atol(argv[ai]);
    // primitive root g mod r
    long g=2; for(;;g++){ int ok=1; long m=r-1; for(long d=2;d*d<=m;d++) if(m%d==0){ if(pw(g,(r-1)/d,r)==1) ok=0; while(m%d==0) m/=d; } if(m>1 && pw(g,(r-1)/m,r)==1) ok=0; if(ok) break; }
    long c[3]={0,0,0}; long x=1;
    for(long k=0;k<r-1;k++){ long b=md(symN(x,r),p); long kk=k%p; long w2=(kk*(kk-1)/2)%p;
      c[0]=(c[0]+b)%p; c[1]=(c[1]+b*kk)%p; c[2]=(c[2]+b*w2)%p; x=x*g%r; }
    printf("%ld %ld %ld %ld %ld %ld\n",p,r,g,c[0],c[1],c[2]); }
}
