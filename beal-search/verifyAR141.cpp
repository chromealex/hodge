#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <vector>
#include <boost/multiprecision/cpp_int.hpp>
using namespace std; using I=int64_t; using Z=boost::multiprecision::cpp_int;
I p=9082261;
I mod(I a,I q=p){a%=q;return a<0?a+q:a;}
I pw(I a,I n,I q=p){I r=1;a=mod(a,q);for(;n;n>>=1,a=a*a%q)if(n&1)r=r*a%q;return r;}
Z det(vector<vector<Z>> A){Z den=1,sign=1;for(int k=0;k<9;k++){int i=k;while(i<10&&A[i][k]==0)i++;assert(i<10);if(i!=k){swap(A[i],A[k]);sign=-sign;}Z a=A[k][k];for(i=k+1;i<10;i++)for(int j=k+1;j<10;j++){Z n=A[i][j]*a-A[i][k]*A[k][j];assert(n%den==0);A[i][j]=n/den;}den=a;}return sign*A[9][9];}
struct Field{I X,e,a,b,c,mask=0,matching=0;array<I,11> th{},cs{};map<I,vector<I>> lookup;};
int main(int argc,char**argv){if(argc>1)p=stoll(argv[1]);assert(p<=30000000&&p%66==1);for(I i=2;i<=p/i;i++)assert(p%i);vector<I> factors;I n=p-1;for(I i=2;i<=n/i;i++)if(n%i==0){factors.push_back(i);while(n%i==0)n/=i;}if(n>1)factors.push_back(n);I g=2;while(any_of(factors.begin(),factors.end(),[&](I f){return pw(g,(p-1)/f)==1;}))g++;I z=pw(g,(p-1)/11),z3=pw(g,(p-1)/3);assert(z!=1&&pw(z,11)==1&&z3!=1&&pw(z3,3)==1);
 vector<I> xs;for(I x=1;x<p;x++)if(x*x%p*x%p==5)xs.push_back(x);assert(xs.size()==3);vector<int8_t> eta(p,-1);eta[0]=0;for(I x=1;x<=p/2;x++)eta[x*x%p]=1;vector<int32_t> roots(p,-1),ip(p);I t=1,u=1,gg=pw(g,11);for(I i=0;i<p-1;i++){roots[u]=t;t=t*g%p;u=u*gg%p;}assert(t==1&&u==1);roots[0]=0;ip[1]=1;for(I x=2;x<p;x++)ip[x]=mod(-(p/x)*ip[p%x]);
 vector<Field> fs;Z common=0;array<I,3> logs{};array<I,15>A{2,10,0,-6,-2,-1,0,2,2,0,1,0,-3,0,1},B{11,25,-31,-6,8,-6,-13,19,3,-5,0,0,0,0,0};map<I,I> lmap;for(I j=0;j<11;j++)lmap[pw(z,j)]=j;
 auto eval=[&](array<I,15> a,I X,I T){I r=0;for(int i=0;i<3;i++)for(int j=0;j<5;j++)r=mod(r+mod(mod(a[5*i+j]*pw(X,i))*pw(T,j)));return r;};
 for(int fi=0;fi<3;fi++){Field f;f.X=xs[fi];f.e=mod(1-4*f.X+2*(f.X*f.X%p));f.a=12*I(ip[f.e])%p;f.b=f.e*I(ip[4])%p;f.c=3*pw(f.a,10)%p;assert(roots[f.b]>0);for(I j=0;j<11;j++){I al=I(roots[f.b])*pw(z,j)%p;assert(pw(al,11)==f.b);f.th[j]=f.a*al%p;}assert(set<I>(f.th.begin(),f.th.end()).size()==11);
 auto bit=[&](I x,I T){I d=x==T?11*pw(T,10)%p:mod(x-T);assert(d);return eta[d]<0;};for(int j=0;j<11;j++)f.mask|=I(bit(f.a,f.th[j]))<<j;assert(f.mask);
 for(I U=0;U<p;U++){I x=f.a*U%p;bool ok=true;for(int j=0;j<11;j++)if(bit(x,f.th[j])!=bool((f.mask>>j)&1)){ok=false;break;}if(ok){f.matching++;f.lookup[pw(U,11)].push_back(U);}}
 f.cs[0]=1;t=1;for(I i=0;i<p-1;i++){f.cs[i%11]+=eta[mod(t-f.c)];t=t*g%p;}assert(t==1);vector<vector<Z>> mat(10,vector<Z>(10));for(int i=0;i<10;i++)for(int j=0;j<10;j++)mat[i][j]=f.cs[(i-j+11)%11]-f.cs[(10-j+11)%11];Z N=det(mat),m=N;assert(N>0);int depth=0;while(m%11==0){depth++;m/=11;}assert(depth>=5);if(fi==0)common=N;else assert(common==N);
 for(I j=1;j<=10;j++){I T=mod(pw(z,j)+pw(z,11-j)),den=eval(B,f.X,T);assert(den);I v=eval(A,f.X,T)*ip[den]%p;auto l=lmap.find(pw(v,(p-1)/11));assert(l!=lmap.end());logs[fi]=mod(logs[fi]+pw(j,4,11)*l->second,11);}
 cout<<"FIELD "<<f.X<<" epsilon="<<f.e<<" mask="<<f.mask<<" matching="<<f.matching<<" order="<<N<<" depth="<<depth<<" cs=";for(auto x:f.cs)cout<<x<<",";cout<<"\n";fs.push_back(move(f));}
 array<I,3> H{};for(int i=0;i<3;i++){auto j=find(xs.begin(),xs.end(),xs[i]*z3%p)-xs.begin();assert(j<3);auto k=find(xs.begin(),xs.end(),xs[j]*z3%p)-xs.begin();assert(k<3);H[i]=mod(logs[j]-logs[k],11);}assert(mod(H[0]+H[1]+H[2],11)==0);if(!(H[0]||H[1]||H[2])){cout<<"H6_ZERO\n";return 0;}cout<<"GENERATOR "<<g<<" ZETA11 "<<z<<" ZETA3 "<<z3<<" L6 ";for(auto x:logs)cout<<x<<",";cout<<" H6 ";for(auto x:H)cout<<x<<",";cout<<"\n";
 I singular=0,local=0,count=0;for(I t=0;t<=p;t++){I h=t==p?1:mod(t*t%p*t+5);if(t!=p&&h==0){singular++;continue;}array<const vector<I>*,3> opts{};bool ok=true;for(int i=0;i<3;i++){auto &f=fs[i];I v=t==p?1:mod(t+f.X);assert(v);I w=I(ip[v]);I q=f.e*h%p*w%p*w%p*w%p;auto it=f.lookup.find(q);if(it==f.lookup.end()){ok=false;break;}opts[i]=&it->second;}if(!ok)continue;local++;for(I a:*opts[0])for(I b:*opts[1])for(I c:*opts[2])if(a*b%p*c%p==1){count++;cout<<"MATCH "<<t<<" "<<a<<" "<<b<<" "<<c<<"\n";assert(t==p-2&&a==1&&b==1&&c==1);}}
 assert(singular==3&&count==1);cout<<"CENSUS projective="<<p+1<<" singular="<<singular<<" local="<<local<<" matches="<<count<<"\nAR141_FINITE_COMPLETE\n";}
