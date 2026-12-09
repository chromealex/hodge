#include <array>
#include <vector>
#include <iostream>
#include <random>
#include <numeric>
#include <algorithm>
#include <cassert>
#include <boost/multiprecision/cpp_int.hpp>
using namespace std; using boost::multiprecision::cpp_int;
constexpr int n=80, P=5, N=2788, q=41;
int mod(int x,int m=5){x%=m;return x<0?x+m:x;}
struct F { array<uint8_t,n> a{}; F(int x=0){a[0]=mod(x);} bool operator==(const F&b)const{return a==b.a;} bool operator!=(const F&b)const{return !(*this==b);} };
F operator+(const F&a,const F&b){F c;for(int i=0;i<n;i++)c.a[i]=(a.a[i]+b.a[i])%5;return c;}
F operator-(const F&a,const F&b){F c;for(int i=0;i<n;i++)c.a[i]=mod(a.a[i]-b.a[i]);return c;}
F operator*(const F&a,const F&b){int c[2*n-1]={};for(int i=0;i<n;i++)if(a.a[i])for(int j=0;j<n;j++)c[i+j]+=a.a[i]*b.a[j];for(int i=2*n-2;i>=n;i--){int z=c[i]%5;c[i-n+16]+=z;c[i-n]+=3*z;}F r;for(int i=0;i<n;i++)r.a[i]=c[i]%5;return r;}
F powf(F a,cpp_int k){F r(1);while(k>0){if((k&1)!=0)r=r*a;k>>=1;if(k)a=a*a;}return r;}
int deg(const vector<int>&a){return (int)a.size()-1;} void trim(vector<int>&a){while(!a.empty()&&!a.back())a.pop_back();}
F inv(const F& a){assert(a!=F(0)); vector<int> u(a.a.begin(),a.a.end()),v(n+1);v[0]=2;v[16]=4;v[n]=1;trim(u);vector<int> s={1},t={};int in[5]={0,1,3,2,4};while(deg(u)>0){if(deg(u)<deg(v)){swap(u,v);swap(s,t);}int k=deg(u)-deg(v),c=u.back()*in[v.back()]%5;for(int j=0;j<(int)v.size();j++)u[k+j]=mod(u[k+j]-c*v[j]);trim(u);if(s.size()<t.size()+k)s.resize(t.size()+k);for(int j=0;j<(int)t.size();j++)s[k+j]=mod(s[k+j]-c*t[j]);trim(s);assert(!u.empty());}assert(s.size()<=n);F r;for(int j=0;j<(int)s.size();j++)r.a[j]=s[j]*in[u[0]]%5;return r;}
F divf(const F&a,const F&b){return a*inv(b);}
F frob(const F&a){int c[5*(n-1)+1]={};for(int i=0;i<n;i++)c[5*i]=a.a[i];for(int i=5*(n-1);i>=n;i--){int z=c[i]%5;c[i-n+16]+=z;c[i-n]+=3*z;}F r;for(int i=0;i<n;i++)r.a[i]=c[i]%5;return r;}
struct Pt{F x,y;bool inf=true;};
Pt neg(Pt a){if(!a.inf)a.y=F(0)-a.y;return a;}
Pt cm(Pt a){if(!a.inf){a.x=F(0)-a.x;a.y=F(2)*a.y;}return a;}
bool eq(Pt a,Pt b){return a.inf==b.inf&&(a.inf||(a.x==b.x&&a.y==b.y));}
Pt add(Pt a,Pt b,F* slope=nullptr){if(slope)*slope=F(0);if(a.inf)return b;if(b.inf)return a;if(a.x==b.x&&a.y+b.y==F(0))return {};F s;if(a.x==b.x){assert(a.y==b.y);s=divf(F(3)*a.x*a.x-F(1),F(2)*a.y);}else s=divf(b.y-a.y,b.x-a.x);if(slope)*slope=s;F x=s*s-a.x-b.x;return {x,s*(a.x-x)-a.y,false};}
Pt mul(Pt a,cpp_int k){if(k<0)return mul(neg(a),-k);Pt r;while(k>0){if((k&1)!=0)r=add(r,a);k>>=1;if(k)a=add(a,a);}return r;}
Pt gm(Pt a,cpp_int u,cpp_int v){return add(mul(a,u),mul(cm(a),v));}
Pt Fr(Pt a){if(!a.inf){a.x=frob(a.x);a.y=frob(a.y);}return a;}
cpp_int order(){cpp_int v=1;for(int j=0;j<n;j++)v*=5;return v;}
F rnd(mt19937&g){F a;for(auto &v:a.a)v=g()%5;return a;}
F sqrtf(F a,const cpp_int& Q, F nonsq){if(a==F(0))return a;cpp_int d=Q-1;int s=0;while(!(d&1)){d>>=1;s++;}F c=powf(nonsq,d),t=powf(a,d),r=powf(a,(d+1)/2);while(t!=F(1)){int j=1;F z=t*t;while(z!=F(1)&&j<s){z=z*z;j++;}assert(j<s);F b=powf(c,cpp_int(1)<<(s-j-1));r=r*b;c=b*b;t=t*c;s=j;}assert(r*r==a);return r;}
struct V{Pt pt;F e;};
V vplus(V a,V b){F s;Pt r=add(a.pt,b.pt,&s);return {r,r.inf?F(0):a.e+b.e+s};}
vector<V> grid(Pt g,int m){vector<Pt> pts(m);vector<F> accum(m);pts[1]=g;for(int j=2;j<m;j++){F s;pts[j]=add(pts[j-1],g,&s);accum[j]=accum[j-1]+s;}assert(eq(pts[m-1],neg(g)));F e=divf(F(0)-accum[m-1],F(m));vector<V> a(m),b(m);for(int j=1;j<m;j++){a[j]={pts[j],F(j)*e+accum[j]};b[j]={cm(pts[j]),F(3)*a[j].e};}vector<V> r(m*m);for(int x=0;x<m;x++)for(int y=0;y<m;y++)r[x*m+y]=vplus(a[x],b[y]);return r;}
int jac(int a,int b){int s=1;a=mod(a,b);while(a){while(a%2==0){a/=2;if(b%8==3||b%8==5)s=-s;}swap(a,b);if(a%4==3&&b%4==3)s=-s;a%=b;}return b==1?s:0;}
int eps(int a,int b){ // psi_E1 primary, then quadratic twist 34. Return inverse epsilon embedded i=2.
 int x=a,y=b,u=0;while(!(mod(x,2)==1&&mod(y,2)==0&&mod(x+y,4)==1)){int z=x;x=-y;y=z;u++;assert(u<4);}int w=1;for(int j=0;j<u;j++)w=w*3%5;return mod(w*jac(34,a*a+b*b));}
int powm(int a,int k,int m){int r=1;while(k){if(k&1)r=r*a%m;a=a*a%m;k>>=1;}return r;}
void print(F a){for(int j=0;j<n;j++)if(a.a[j])cout<<j<<":"<<(int)a.a[j]<<",";cout<<"\n";}
int main(int argc,char**argv){F z;z.a[1]=1;F w=z;for(int j=1;j<=n;j++){w=frob(w);if(j==16||j==40){F d=w-z;assert(d!=F(0));assert(d*inv(d)==F(1));}}assert(w==z);cout<<"irreducibility PASS\n";mt19937 rng(argc>1?stoi(argv[1]):31);auto Q=order();F ns;do{ns=rnd(rng);}while(powf(ns,(Q-1)/2)!=F(4));Pt g;int fa=-1,fb=0;for(int trial=0;trial<100;trial++){F x=rnd(rng),a=x*x*x-x;if(a!=F(0)&&powf(a,(Q-1)/2)!=F(1))continue;Pt t{x,sqrtf(a,Q,ns),false};if(!fb){for(int b:{2,-2})if(eq(Fr(t),gm(t,-1,b)))fb=b;assert(fb);}
 cpp_int xg=1,yg=0;for(int j=0;j<n;j++){cpp_int z=xg*fa-yg*fb;yg=xg*fb+yg*fa;xg=z;}xg--;assert(xg%N==0&&yg%N==0);g=gm(t,xg/N,yg/N);assert(mul(g,N).inf);bool good=true;for(auto [a,b]:vector<pair<int,int>>{{1,1},{4,1},{4,-1},{5,4},{5,-4}}){int v=a*a+b*b; if(gm(g,N*a/v,-N*b/v).inf)good=false;}if(good)break;g={};}assert(!g.inf);assert(g.y*g.y==g.x*g.x*g.x-g.x);assert(eq(Fr(g),gm(g,fa,fb)));cerr<<"generator frob "<<fa<<","<<fb<<"\n";
 Pt g68=mul(g,41*5),g41=mul(g,68*38); // inverse 41 mod68 =5; inverse 68 mod41 =38? check
 assert(eq(add(g68,g41),g));assert(mul(g68,68).inf&&mul(g41,41).inf);
 auto v68=grid(g68,68),v41=grid(g41,41);cerr<<"grids\n";
 int root=9,gen=6;assert(root*root%q==q-1);int log[q];fill(log,log+q,-1);for(int j=0,z=1;j<q-1;j++,z=z*gen%q){assert(log[z]==-1);log[z]=j;}
 auto bin=[&](int a,int b){int x=mod(a+root*b,q),y=mod(a-root*b,q);assert(x&&y);return mod(log[x]-log[y],5);};
 int step=bin(fa,fb);assert(eps(mod(fa,N),mod(fb,N))==1);vector<uint8_t> seen(N*N);array<F,5> bins{},seeds{};long count=0,reps=0;
 for(int a=0;a<N;a++)for(int b=0;b<N;b++){int idx=a*N+b;if(seen[idx]||gcd(a*a+b*b,N)!=1)continue;int j=bin(a,b);V u=v68[(a%68)*68+b%68],v=v41[(a%41)*41+b%41];F slope;assert(!u.pt.inf&&!v.pt.inf&&u.pt.x!=v.pt.x);slope=divf(v.pt.y-u.pt.y,v.pt.x-u.pt.x);F value=F(eps(a,b))*(u.e+v.e+slope);seeds[j]=seeds[j]+value;int x=a,y=b,k=0;do{assert(!seen[x*N+y]);seen[x*N+y]=1;k++;int z=mod(fa*x-fb*y,N);y=mod(fb*x+fa*y,N);x=z;}while(x!=a||y!=b);assert(k==80);count+=k;reps++;}
 for(int j=0;j<5;j++){F a=seeds[j];for(int k=0;k<80;k++){bins[mod(j+k*step,5)]=bins[mod(j+k*step,5)]+a;a=frob(a);}assert(a==seeds[j]);}
 assert(count==3276800&&reps==40960);F scale=inv(F(4*N));for(auto& b:bins)b=b*scale;
 F c0,c1,c2;for(int j=0;j<5;j++){c0=c0+bins[j];c1=c1+F(j)*bins[j];c2=c2+F(j*(j-1)/2)*bins[j];}cout<<"count "<<count<<" reps "<<reps<<" step "<<step<<"\n";for(int j=0;j<5;j++){cout<<"bin "<<j<<" ";print(bins[j]);}cout<<"c0 ";print(c0);cout<<"c1 ";print(c1);cout<<"c2 ";print(c2);assert(c0==F(0)&&c1==F(0)&&c2!=F(0));
}
