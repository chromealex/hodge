#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <assert.h>
static int vec[48]={-1,1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-2,0,0,2,2,0,0,-2,-1,1,1,-1,0,0,1};
static int tab[1024],us[136],ch[136],nc;
static int mod(int64_t a,int n){int r=a%n;return r<0?r+n:r;}
static int gcd(int a,int b){while(b){int t=a%b;a=b;b=t;}return abs(a);}
static int canon(int c,int d){int r=1024;for(int u=1;u<32;u+=2){int t=32*((c*u)&31)+((d*u)&31);if(t<r)r=t;}return r;}
static int jac(int a,int n){int s=1;a=mod(a,n);while(a){while(!(a&1)){a/=2;if(n%8==3||n%8==5)s=-s;}int t=a;a=n;n=t;if(a%4==3&&n%4==3)s=-s;a%=n;}return n==1?s:0;}
static int sym(int a,int b){a=mod(a,b);int g=gcd(a,b);a/=g;b/=g;int k0=1,k1=0,out=0,sign=1;while(b){int q=a/b,r=a%b,k=q*k1+k0;out+=tab[32*((sign*k)&31)+(k1&31)];a=b;b=r;k0=k1;k1=k;sign=-sign;}return out;}
static int twist(int a,int b){int sum=0;for(int i=0;i<nc;i++)sum+=ch[i]*sym(a*136+us[i]*b,b*136);return sum;}
static int powm(int a,int n,int m){int64_t r=1,x=mod(a,m);while(n){if(n&1)r=r*x%m;x=x*x%m;n>>=1;}return (int)r;}
static int *logs(int p,int n){int M=1;for(int i=0;i<n;i++)M*=p;int pp=M*p;int *l=malloc(pp*sizeof(int));assert(l);for(int j=0;j<pp;j++)l[j]=-1;int t=1;for(int j=0;j<M;j++){assert(l[t]==-1);l[t]=j;t=mod((int64_t)t*(p+1),pp);}assert(t==1);return l;}
static void run(int p,int expected){int M=p*p,pp=M*p,ap=0;for(int x=0;x<p;x++){int v=mod(x*x*x-1156*x,p);if(v)ap-=powm(v,(p-1)/2,p)==1?1:-1;}
int alpha=-1;for(int a=mod(ap,p);a<M;a+=p)if(mod(a*a-ap*a+p,M)==0){assert(alpha<0);alpha=a;}assert(alpha>=0);
int inv=powm(alpha,M-p-1,M),u=powm(inv,2,M),v=powm(inv,3,M),jinv=powm(p-1,p-2,p),*l=logs(p,1);int c0=0,c1=0,c2=0;
for(int a=1;a<M;a++)if(a%p){int j=l[powm(a,p-1,M)];assert(j>=0);j=mod(j*jinv,p);int w=mod(u*twist(a,M)-v*twist(a%p,p),M);c0=mod(c0+w,M);c1=mod(c1+j*w,M);c2=mod(c2+(int64_t)j*(j-1)/2*w,M);}
free(l);assert(c0==0&&c1%p==0);
l=logs(p,2);jinv=powm(p-1,M-p-1,M);int sum=0,lower=0,apinv=powm(ap,p-2,p);for(int a=1;a<pp;a++)if(a%p){int j=l[powm(a,p-1,pp)];assert(j>=0);j=mod((int64_t)j*jinv,M);int w=(j%p)*(j/p)%p;sum=mod(sum+w*twist(a,pp),p);lower=mod(lower+w*twist(a%M,M),p);}free(l);assert(lower==0);int high=mod(powm(apinv,3,p)*sum,p);int ans=mod(c2-(int64_t)(p-1)/2*c1+p*high,M);assert(ans==expected);
printf("p=%d ap=%d alpha=%d F1=[%d,%d,%d] c_(p+1) mod p=%d lower=%d c2=%d\n",p,ap,alpha,c0,c1,c2,high,lower,ans);}
int main(void){int k=0;for(int i=0;i<1024;i++)if(((i>>5)&1)||(i&1)){if(canon(i>>5,i&31)==i)tab[i]=vec[k++];}assert(k==48);for(int i=0;i<1024;i++)if(((i>>5)&1)||(i&1))tab[i]=tab[canon(i>>5,i&31)];for(int u=1;u<136;u++)if(gcd(u,136)==1){us[nc]=u;ch[nc++]=jac(136,u);}assert(nc==64);assert(sym(0,1)==1&&twist(0,1)==0);run(5,8);run(13,21);run(61,1525);puts("PASS");}
