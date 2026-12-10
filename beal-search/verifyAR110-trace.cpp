#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <vector>
#include <string>
using namespace std;
constexpr int p=980893,X=62776,w=618743;
int m(int64_t x){return (x%p+p)%p;}
int powm(int a,int n){int r=1;for(;n;n>>=1,a=m(int64_t(a)*a))if(n&1)r=m(int64_t(r)*a);return r;}
int main(int argc,char**argv){
 bool direct=argc==2&&string(argv[1])=="--direct";
 assert(argc==1||direct);
 for(int i=2;i*i<=p;i++)assert(p%i);
 assert(powm(X,3)==5&&w!=1&&powm(w,3)==1);
 vector<int8_t> eta(p,-1);eta[0]=0;vector<int> cubes(p);
 for(int i=1;i<p;i++)eta[m(int64_t(i)*i)]=1;
 for(int i=0;i<p;i++)cubes[i]=m(int64_t(m(int64_t(i)*i))*i);
 auto tr=[&](int a,int b){a=m(a);int s=0,v=m(b);for(int x=0;x<p;x++){int q=cubes[x]+v;if(q>=p)q-=p;s-=eta[q];v+=a;if(v>=p)v-=p;}return s;};
 auto chart=[&](int t){return t==p?tr(0,-5):tr(m(15LL*t),m(5LL*(5-cubes[t])));};
 vector<int> ts;int t;
 while(cin>>t){assert(t>=0&&t<=p);ts.push_back(t);}
 assert(ts.size()==8180);
 vector<int> allowed(p+1),done(p+1),absTr(p+1);
 for(int t:ts){assert(!allowed[t]);allowed[t]=1;assert(t==p||m(5+cubes[t])!=0);}
 int target=tr(-30,65);assert(target==-1150);
 int num=0,passed=0;
 for(int t:ts){
  if(done[t])continue;
  int T=abs(chart(t));num++;
  vector<int> orb;
  if(direct)orb={t};
  else if(t==0||t==p)orb={0,p};
  else{int r=m(int64_t(m(int64_t(X)*X))*powm(t,p-2));for(int j=0;j<3;j++){orb.push_back(t);orb.push_back(r);t=m(int64_t(t)*w);r=m(int64_t(r)*w);}}
  for(int u:orb){assert(allowed[u]);if(done[u])assert(absTr[u]==T);done[u]=1;absTr[u]=T;}
 }
 for(int t:ts){assert(done[t]);bool ok=absTr[t]%11==5||absTr[t]%11==6;passed+=ok;cout<<t<<' '<<absTr[t]<<' '<<ok<<'\n';}
 assert(num==(direct?8180:1364)&&passed==1308);
 cerr<<"target="<<target<<" direct="<<num<<" pass="<<passed<<" singular="<<((p+1)%11)<<'\n';
}
