#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <assert.h>
static int vec[48]={-1,1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-2,0,0,2,2,0,0,-2,-1,1,1,-1,0,0,1};
static int tab[1024],us[136],ch[136],nc;
static int mod(int a,int n){int r=a%n;return r<0?r+n:r;}
static int gcd(int a,int b){while(b){int t=a%b;a=b;b=t;}return a;}
static int canon(int c,int d){int r=1024;for(int u=1;u<32;u+=2){int t=32*((c*u)&31)+((d*u)&31);if(t<r)r=t;}return r;}
static int jac(int a,int n){int s=1;a=mod(a,n);while(a){while(!(a&1)){a/=2;if(n%8==3||n%8==5)s=-s;}int t=a;a=n;n=t;if(a%4==3&&n%4==3)s=-s;a%=n;}return n==1?s:0;}
static int sym(int a,int b){a=mod(a,b);int g=gcd(a,b);a/=g;b/=g;int k0=1,k1=0,out=0,sign=1;while(b){int q=a/b,r=a%b,k=q*k1+k0;out+=tab[32*((sign*k)&31)+(k1&31)];a=b;b=r;k0=k1;k1=k;sign=-sign;}return out;}
static int twist(int a,int b){int sum=0;for(int i=0;i<nc;i++)sum+=ch[i]*sym(a*136+us[i]*b,b*136);return sum;}
static int powm(int a,int n,int m){int64_t r=1,x=mod(a,m);while(n){if(n&1)r=r*x%m;x=x*x%m;n>>=1;}return (int)r;}
static void run(int p,int n,int expected){int M=n==1?p:p*p, pp=M*p;int ap=0;for(int x=0;x<p;x++){int v=mod(x*x*x-1156*x,p);if(v)ap-=powm(v,(p-1)/2,p)==1?1:-1;}
int alpha=-1;for(int a=mod(ap,p);a<M;a+=p)if(mod(a*a-ap*a+p,M)==0){assert(alpha<0);alpha=a;}assert(alpha>=0);
int inv=powm(alpha,M-M/p-1,M),u=powm(inv,n+1,M),v=powm(inv,n+2,M),jinv=powm(p-1,M-M/p-1,M);
int *logs=malloc(pp*sizeof(int)),*lower=malloc(M*sizeof(int));assert(logs&&lower);for(int j=0;j<pp;j++)logs[j]=-1;int t=1;for(int j=0;j<M;j++){assert(logs[t]==-1);logs[t]=j;t=(int)((int64_t)t*(p+1)%pp);}assert(t==1);for(int a=1;a<M;a++)if(a%p)lower[a]=twist(a,M);
int64_t moments[3]={0,0,0};for(int a=1;a<pp;a++)if(a%p){int j=logs[powm(a,p-1,pp)];assert(j>=0);j=j*jinv%M;int w=mod(u*twist(a,pp)-v*lower[a%M],M);moments[0]=(moments[0]+w)%M;moments[1]=(moments[1]+(int64_t)j*w)%M;moments[2]=(moments[2]+(int64_t)j*(j-1)/2*w)%M;}
assert(moments[0]==0&&moments[1]==0);if(expected>=0)assert(moments[2]==expected);printf("p=%d n=%d a_p=%d alpha=%d moments=%lld,%lld,%lld\n",p,n,ap,alpha,(long long)moments[0],(long long)moments[1],(long long)moments[2]);free(logs);free(lower);}
int main(void){int k=0;for(int i=0;i<1024;i++)if(((i>>5)&1)||(i&1)){if(canon(i>>5,i&31)==i)tab[i]=vec[k++];}assert(k==48);for(int i=0;i<1024;i++)if(((i>>5)&1)||(i&1))tab[i]=tab[canon(i>>5,i&31)];for(int u=1;u<136;u++)if(gcd(u,136)==1){us[nc]=u;ch[nc++]=jac(136,u);}assert(nc==64);assert(sym(0,1)==1&&twist(0,1)==0);run(5,2,8);run(13,2,21);for(int p=29;p<=61;p+=4)if(p==29||p==37||p==41||p==53||p==61)run(p,1,-1);run(61,2,1525);puts("PASS");}
