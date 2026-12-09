// Exact mod-p quadratic Iwasawa coefficient for E34 (twist of 32a by chi_136): ordinary (alpha-stabilised) or signed plus (Theta_1).
#include "ms.h"
#include <string.h>
static int CHI[136];
static long kron136(long u){ /* Kronecker symbol (136/u) for u mod 136 via (2/u)(17/u)... 136=8*17: (136/u)=(2/u)^3 (17/u)=(2/u)(u/17) */
  if(u%2==0||u%17==0) return 0; long r=u%8; int s2=(r==1||r==7)?1:-1; long t=u%17,q=1; for(int i=0;i<8;i++) q=q*t%17; int s17=(q==1)?1:-1; return s2*s17; }
static long B(long x,long N){ /* twisted symbol at x/N, N coprime to 136 */ long s=0; for(long u=0;u<136;u++) if(CHI[u]) s+=CHI[u]*sym(x*136+u*N, N*136); return s; }
static long pw(long a,long e,long m){long r=1;a%=m;if(a<0)a+=m;while(e){if(e&1)r=r*a%m;a=a*a%m;e>>=1;}return r;}
static long inv(long a,long m){return pw(a,m-2,m);}
int main_cert(int argc,char**argv){
  load_tab("tab32.txt"); for(int u=0;u<136;u++)CHI[u]=kron136(u);
  long p=atol(argv[1]);
  long ap=0; for(long x=0;x<p;x++){long v=((x*x%p)*x%p - 1156%p*x%p + 2*p)%p; if(v){ap-= (pw(v,(p-1)/2,p)==1)?1:-1;}}
  long P2=p*p; long c[3]={0,0,0};
  long ainv = (p%4==1)? inv(((ap%p)+p)%p,p):0;
  for(long a=1;a<P2;a++){ if(a%p==0) continue;
    long k=(pw(a,p-1,P2)-1)/p % p; long j=(p-k)%p; /* <a>=1+jp mod p^2 */
    long w0=1,w1=j%p,w2=(j*(j-1)/2)%p;
    long b=B(a,P2)%p; if(b<0)b+=p;
    long mu;
    if(p%4==1){ long b1=B(a%p,p)%p; if(b1<0)b1+=p; mu=( (ainv*ainv%p)*b%p - (ainv*ainv%p*ainv%p)*b1%p + p )%p; }
    else mu=b;
    c[0]=(c[0]+mu*w0)%p; c[1]=(c[1]+mu*w1)%p; c[2]=(c[2]+mu*w2)%p; }
  printf("%ld %s a_p=%ld c0=%ld c1=%ld c2=%ld %s\n",p,(p%4==1)?"ord":"ss+",ap,c[0],c[1],c[2],(c[0]==0&&c[1]==0&&c[2]!=0)?"CERT":"NO");
}
int main(int argc,char**argv){load_tab("tab32.txt"); for(int u=0;u<136;u++)CHI[u]=kron136(u); long m=atol(argv[1]); long s=0; for(long a=1;a<m;a++){long l=pw(a,(m-1)/2,m)==1?1:-1; s+=l*B(a,m);} printf("%ld\n",s);}
