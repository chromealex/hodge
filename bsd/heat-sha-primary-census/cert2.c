// (a) ordinary: c2 mod p^2 from alpha-stabilised level p^3 sums; (b) supersingular minus: Theta_2 coefficients mod p up to t^(p+1)
#include "ms.h"
static int CHI[136];
static long kron136(long u){ if(u%2==0||u%17==0) return 0; long r=u%8; int s2=(r==1||r==7)?1:-1; long t=u%17,q=1; for(int i=0;i<8;i++) q=q*t%17; return s2*((q==1)?1:-1); }
static long B(long x,long N){ long s=0; for(long u=0;u<136;u++) if(CHI[u]) s+=CHI[u]*sym(x*136+u*N, N*136); return s; }
typedef __int128 L;
static long md(L a,long m){a%=m; if(a<0)a+=m; return (long)a;}
static long pw(long a,long e,long m){L r=1,b=md(a,m);while(e){if(e&1)r=r*b%m;b=b*b%m;e>>=1;}return (long)r;}
static long inv(long a,long m){ long g=m,x=0,x1=1,aa=md(a,m); while(aa){long q=g/aa,t=g-q*aa;g=aa;aa=t;t=x-q*x1;x=x1;x1=t;} return md(x,m);}
int main(int argc,char**argv){
  load_tab("tab32.txt"); for(int u=0;u<136;u++)CHI[u]=kron136(u);
  long p=atol(argv[1]); long P2=p*p,P3=P2*p;
  long ap=0; for(long x=0;x<p;x++){long v=md((L)x*x%p*x-1156*x,p); if(v) ap-=(pw(v,(p-1)/2,p)==1)?1:-1;}
  if(p%4==1){
    // unit root alpha mod p^2: alpha = ap - p/alpha, iterate
    long al=md(ap,P2); for(int i=0;i<6;i++) al=md(ap - (L)p*inv(al,P2),P2);
    if(md((L)al*al - (L)ap*al + p,P2)) {printf("alpha fail\n");return 1;}
    long ai=inv(al,P2), ai3=md((L)ai*ai%P2*ai,P2), ai4=md((L)ai3*ai,P2);
    long c[3]={0,0,0};
    for(long a=1;a<P3;a++){ if(a%p==0)continue;
      long P4=P3*p; long k=md((pw(a,p-1,P4)-1)/p, P3); // a^(p-1)=1+kp mod p^4 ; <a>^(p-1)=a^(p-1)
      // <a> = gamma^j, gamma=1+p: j = log(a^(p-1))/((p-1)log(1+p)) mod p^2 ; compute via log series mod p^3 -> use exact: find j mod p^2 with (1+p)^(j(p-1)) = a^(p-1) mod p^3
      static long *J=0; if(!J){J=malloc(sizeof(long)*P3); for(long i=0;i<P3;i++)J[i]=-1; long g=pw(1+p,p-1,P3),x=1; for(long j=0;j<P2;j++){J[x]=j; x=md((L)x*g,P3);} }
      long y=pw(a,p-1,P3); long j=J[y]; if(j<0){printf("log fail\n");return 1;}
      long b=md(B(a,P3),P2), b1=md(B(a%P2,P2),P2);
      long mu=md((L)ai3*b - (L)ai4*b1, P2);
      long w1=j%P2, w2=md((L)j*(j-1)/2,P2);
      c[0]=md(c[0]+mu,P2); c[1]=md(c[1]+(L)mu*w1,P2); c[2]=md(c[2]+(L)mu*w2,P2); (void)k; }
    printf("%ld ord a_p=%ld  mod p^2: c0=%ld c1=%ld c2=%ld  v(c2)=%d\n",p,ap,c[0],c[1],c[2], c[2]==0?2:(c[2]%p==0?1:0));
  } else {
    long *c=calloc(p+2,sizeof(long));
    for(long a=1;a<P3;a++){ if(a%p==0)continue;
      long k=((pw(a,p-1,P3)-1)/p)%P2; // a^(p-1)=1+kp mod p^3, <a>=(1+p)^j: j(p-1) p + ... ; solve via table
      static long *J=0; if(!J){J=malloc(sizeof(long)*P3); for(long i=0;i<P3;i++)J[i]=-1; long g=pw(1+p,p-1,P3),x=1; for(long j=0;j<P2;j++){J[x]=j; x=md((L)x*g,P3);} }
      long j=J[pw(a,p-1,P3)]; long j0=j%p,j1=j/p; long b=md(B(a,P3),p);
      // C(j,m) mod p by Lucas for m<=p+1: m=m0+m1 p
      long cb=1; // C(j0,m0) iteratively
      for(long m=0;m<=p+1;m++){ long m0=m%p,m1=m/p; long v;
        // compute C(j0,m0) mod p
        long num=1,den=1; for(long i=0;i<m0;i++){num=num*md(j0-i,p)%p;den=den*((i+1)%p)%p;} v=num*inv(den,p)%p; if(m1==1) v=v*j1%p;
        c[m]=(c[m]+b*v)%p; }
      (void)k;(void)cb; }
    int lowzero=1; for(long m=0;m<p-1;m++) if(c[m]) lowzero=0;
    printf("%ld ss- Theta2: low coeffs (deg<p-1) zero=%d, [t^(p+1)]=%ld\n",p,lowzero,c[p+1]);
  }
}
