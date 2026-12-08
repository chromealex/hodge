// F57 deterministic relation discovery for K=Q((2*7^s)^(1/7)).
// Discovery only: verify independently with verifyF57.py.
#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <map>
#include <random>
#include <vector>
using namespace std; using I=__int128_t; using V=array<int,7>;
const int B=31480; int D,S;
int mod(long long a,int p){a%=p;return a<0?a+p:a;}
int pw(int a,int n,int p){long long r=1,x=mod(a,p);while(n){if(n&1)r=r*x%p;x=x*x%p;n>>=1;}return r;}
vector<int> primes(){vector<int> ps;for(int p=2;p<=B;p++){bool b=true;for(int q:ps){if(q*q>p)break;if(p%q==0){b=false;break;}}if(b)ps.push_back(p);}return ps;}
I norm(V const &v){I a[7][7];for(int i=0;i<7;i++)for(int j=0;j<7;j++){int k=(i-j+7)%7;int c=(k+j>=7?2:1)*((S*k%7+S*j%7>=7)?7:1);a[i][j]=(I)v[k]*c;}I d=1;int s=1;for(int k=0;k<6;k++){int i=k;while(i<7&&!a[i][k])i++;if(i==7)return 0;if(i!=k){for(int j=0;j<7;j++)swap(a[i][j],a[k][j]);s=-s;}I q=a[k][k];for(int i=k+1;i<7;i++){for(int j=k+1;j<7;j++)a[i][j]=(a[i][j]*q-a[i][k]*a[k][j])/d;a[i][k]=0;}d=q;}return s*a[6][6];}
void trim(vector<int>&a){while(!a.empty()&&!a.back())a.pop_back();}
vector<int> gcdpoly(V const&v,int p){vector<int>a={mod(-D,p),0,0,0,0,0,0,1},b;int inv7=pw(7,p-2,p);for(int i=0;i<7;i++)b.push_back(mod((long long)v[i]*pw(inv7,S*i/7,p),p));trim(b);while(!b.empty()){int inv=pw(b.back(),p-2,p);while(a.size()>=b.size()){int z=(long long)a.back()*inv%p;size_t d=a.size()-b.size();for(size_t i=0;i<b.size();i++)a[i+d]=mod(a[i+d]-(long long)z*b[i],p);trim(a);}swap(a,b);}int inv=pw(a.back(),p-2,p);for(int&x:a)x=(long long)x*inv%p;return a;}
int main(int argc,char**argv){S=argc>1?atoi(argv[1]):2;if(S<1||S>6)return 2;D=2;for(int i=0;i<S;i++)D*=7;long long limit=argc>2?atoll(argv[2]):2000000;auto ps=primes();map<int,int> base,cap,used;map<pair<int,vector<int>>,int> ids;int N=0;for(int p:ps){int n=0;if(p==2||p==7)n=1;else if(p%7==1)n=pw(D,(p-1)/7,p)==1?7:0;else{int d=1;while(pw(p,d,7)!=1)d++;long long a=1;for(int i=0;i<d&&a<=B;i++)a*=p;n=1+(a<=B?6/d:0);}base[p]=N;cap[p]=n;N+=n;}cerr<<"s="<<S<<" N="<<N<<"\n";vector<vector<pair<int,int>>> piv(N);int rank=0,extra=0;mt19937 gen(S==1?5614:5700+S);vector<int>inv(31);for(int i=1;i<31;i++)inv[i]=pw(i,29,31);for(long long it=1;it<=limit;it++){V v;for(int&x:v)x=(int)(gen()%9)-4;I nn=norm(v);if(nn<0)nn=-nn;if(nn==0||nn>INT64_MAX)continue;uint64_t n=(uint64_t)nn;vector<pair<int,int>> fs;for(int p:ps){if((uint64_t)p*p>n)break;if(n%p==0){int e=0;do{n/=p;e++;}while(n%p==0);fs.push_back({p,e});}}if(n>1){if(n>B)continue;fs.push_back({(int)n,1});}vector<pair<int,int>> entries;bool ok=true;for(auto[p,e]:fs){vector<int> f;if(p==2||p==7)f={0,1};else f=gcdpoly(v,p);int d=(int)f.size()-1;long long nd=1;for(int u=0;u<d&&nd<=B;u++)nd*=p;if(d<=0||e%d||nd>B){ok=false;break;}if(p!=2&&p!=7){if(p%7==1){if(d!=1){ok=false;break;}}else{int o=1;while(pw(p,o,7)!=1)o++;if(d!=1&&d!=o){ok=false;break;}if(d>1){int r=0;while(r<p&&pw(r,7,p)!=D%p)r++;int y=0;for(auto j=f.rbegin();j!=f.rend();++j)y=mod((long long)y*r+*j,p);if(!y){ok=false;break;}}}}
 auto key=make_pair(p,f);auto k=ids.find(key);if(k==ids.end()){if(used[p]>=cap[p]){ok=false;break;}k=ids.emplace(key,base[p]+used[p]++).first;}entries.push_back({k->second,e/d%31});}
 if(!ok)continue;vector<uint8_t> row(N);for(auto[j,e]:entries)row[j]=e;bool added=false;for(int j=N-1;j>=0;j--)if(row[j]){if(piv[j].empty()){int u=inv[row[j]];for(int k=0;k<=j;k++)if(row[k])piv[j].push_back({k,row[k]*u%31});rank++;added=true;break;}int c=row[j];for(auto[k,e]:piv[j])row[k]=mod((int)row[k]-c*e,31);}
 if(added||rank==N){for(int x:v)cout<<x+4;cout<<'\n';if(!added)extra++;if(rank==N&&extra>=12){cerr<<"DONE "<<it<<" rank="<<rank<<" extra="<<extra<<"\n";return 0;}}
 if(it%10000==0)cerr<<it<<" rank="<<rank<<" cols="<<ids.size()<<"\n";
 }cerr<<"END rank="<<rank<<" cols="<<ids.size()<<"\n";return 1;}
