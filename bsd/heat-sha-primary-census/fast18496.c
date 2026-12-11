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
  if(argc>1 && argv[1][0]=='t'){ // self test vs B
    long bad=0,tot=0; srand(1); for(int t=0;t<20000;t++){ long M=1+rand()%5000; long x=rand()%(3*M)-M; long v1=B(x,M), v2=symN(x,M); tot++; if(v1!=v2){ if(bad<5) printf("mismatch x=%ld M=%ld B=%ld N=%ld\n",x,M,v1,v2); bad++;} }
    long sb=0; for(int t=0;t<20000;t++){ long M=2+rand()%5000; long x=rand()%M; if(symN(x,M)!=symN(M-x,M)) sb++; } printf("selftest: %ld/%ld mismatches, even-symmetry failures %ld\n",bad,tot,sb); return 0; }
  for(int ai=1; ai<argc; ai++){ long p=atol(argv[ai]); long P2=p*p;
    long ap=0; for(long x=0;x<p;x++){long v=md((L)x*x%p*x-1156*x,p); if(v) ap-=(pw(v,(p-1)/2,p)==1)?1:-1;}
    long c[3]={0,0,0}; long ainv=(p%4==1)?inv(md(ap,p),p):0; long a2=(L)ainv*ainv%p, a3=(L)a2*ainv%p;
    for(long a=1;2*a<P2;a++){ if(a%p==0) continue;
      long k=((pw(a,p-1,P2)-1)/p)%p; long j=(p-k)%p;
      long w1=j, w2=(L)j*(j-1)/2%p;
      long b=md(symN(a,P2),p); long mu;
      if(p%4==1){ long b1=md(symN(a%p,p),p); mu=md((L)a2*b-(L)a3*b1,p);} else mu=b;
      mu=2*mu%p; c[0]=(c[0]+mu)%p; c[1]=(c[1]+(L)mu*w1)%p; c[2]=(c[2]+(L)mu*w2)%p; }
    printf("%ld %s a_p=%ld c0=%ld c1=%ld c2=%ld %s\n",p,(p%4==1)?"ord":"ss+",ap,c[0],c[1],c[2],(c[0]==0&&c[1]==0&&c[2]!=0)?"CERT":"NO"); fflush(stdout); }
}
