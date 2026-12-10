#include <bits/stdc++.h>
using namespace std; using I=long long; using A=array<I,3>;
I p; I powm(I a,I n){I r=1;a=(a%p+p)%p;for(;n;n>>=1,a=a*a%p)if(n&1)r=r*a%p;return r;} A mul(A a,A b){A r{};for(int i=0;i<3;i++)for(int j=0;j<3;j++)r[(i+j)%3]=(r[(i+j)%3]+a[i]*b[j]*(i+j>=3?5:1))%p;return r;} A pp(A a,I n){A r{1,0,0};for(;n;n>>=1,a=mul(a,a))if(n&1)r=mul(r,a);return r;}
int main(int argc,char**argv){int B=argc>1?atoi(argv[1]):30000000;assert(B>=67&&B<=30000000);vector<bool> comp(B+1);for(int i=2;i<=B/i;i++)if(!comp[i])for(int j=i*i;j<=B;j+=i)comp[j]=1;int count=0; for(p=67;p<=B;p+=66){if(comp[p]||powm(5,(p-1)/3)!=1||powm(2,(p-1)/11)!=1)continue;I iv=powm(4,p-2);if(pp({iv,p-1,2*iv%p},(p-1)/11)!=A{1,0,0})continue;
 I X=0;for(I x=1;x<p;x++)if(x*x%p*x%p==5){X=x;break;} assert(X);I e=(1-4*X+2*(X*X%p)+4*p)%p,a=12*powm(e,p-2)%p,c=3*powm(a,10)%p;
 vector<I> fac;I n=p-1;for(I j=2;j<=n/j;j++)if(n%j==0){fac.push_back(j);while(n%j==0)n/=j;}if(n>1)fac.push_back(n);I g=2;while(any_of(fac.begin(),fac.end(),[&](I q){return powm(g,(p-1)/q)==1;}))g++;
 vector<int8_t> eta(p,-1);eta[0]=0;for(I i=1;i<=p/2;i++)eta[i*i%p]=1;I t=1;array<I,11> cs{};cs[0]=1;int k=0;for(I i=0;i<p-1;i++){cs[k]+=eta[(t-c+p)%p];t=t*g%p;if(++k==11)k=0;}
 int v=0;for(int j=0;j<10;j++){I b=0;for(int k=j;k<=10;k++){I bin=1;for(int l=1;l<=j;l++)bin=bin*(k-l+1)/l;b+=cs[k]*bin;}if(b%11)break;v++;}count++;cout<<p<<" X="<<X<<" g="<<g<<" vlow="<<v<<" cs=";for(auto u:cs)cout<<u<<",";cout<<endl;if(v>=5){cerr<<"DEPTH "<<p<<" count="<<count<<endl;}}
 cerr<<"done "<<count<<endl;}
