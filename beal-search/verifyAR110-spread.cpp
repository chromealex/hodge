#include <array>
#include <algorithm>
#include <cassert>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <vector>
using namespace std;
constexpr int q=11, Q=121, MAP=14641;
int m(int x){return (x%11+11)%11;}
const int inv[11]={0,1,6,4,3,9,2,8,7,5,10};
struct Row {uint8_t s,k,u,v,n,y,z;};
static_assert(sizeof(Row)==7);
struct Prep {uint8_t s,k,n,line; uint16_t key;};
int main(int argc,char**argv){
 if(argc!=2)return 2;
 ifstream in(argv[1],ios::binary);assert(in);
 vector<array<uint16_t,Q>> compat(MAP);
 for(int a=0;a<q;a++)for(int b=0;b<q;b++)if(a||b)for(int y=0;y<q;y++)for(int z=0;z<q;z++){
  auto &v=compat[(a*q+b)*Q+y*q+z];int n=0;
  for(int j=0;j<q;j++)for(int k=0;k<q;k++){
   int A,B,C,D;
   if(a){C=j;D=k;A=m((y-b*C)*inv[a]);B=m((z-b*D)*inv[a]);}
   else{A=j;B=k;C=m(y*inv[b]);D=m(z*inv[b]);}
   assert(m(a*A+b*C)==y&&m(a*B+b*D)==z);
   v[n++]=((A*q+B)*q+C)*q+D;
  }assert(n==Q);
 }
 const int knownCap[11]={12,10,10,9,10,10,9,10,10,10,11};
 vector<uint16_t> counts(Q*MAP);int global=0,gb=-1,gd=-1,ge=-1;uint64_t rowTests=0,updates=0;int combos=0;
 cout<<"{\"byBeta\":[";
 for(int beta=0;beta<q;beta++){
  uint32_t n=0;in.read(reinterpret_cast<char*>(&n),4);assert(in&&n>0);vector<Row> rows(n);in.read(reinterpret_cast<char*>(rows.data()),n*sizeof(Row));assert(in);
  vector<Prep> ps;ps.reserve(n);
  for(auto r:rows){assert(r.s>0&&r.s<11&&r.k<11&&r.u<11&&r.v<11&&r.n<11&&r.y<11&&r.z<11);
   int norm=m(r.s*r.s+r.k*r.k);assert(norm);int re=m((r.u*r.s+r.v*r.k)*inv[norm]),im=m((r.v*r.s-r.u*r.k)*inv[norm]);
   assert(m(re*r.s-im*r.k)==r.u&&m(im*r.s+re*r.k)==r.v);
   ps.push_back({r.s,r.k,r.n,(uint8_t)(q*re+im),(uint16_t)((r.s*q+r.k)*Q+r.y*q+r.z)});
  }
  int best=0,bd=-1,be=-1,braw=-1;uint64_t before=rowTests;
  for(int d=0;d<q;d++){
   array<vector<int>,q> buckets;for(int i=0;i<(int)ps.size();i++){const auto&r=ps[i];buckets[m((r.n-d*r.k)*inv[r.s])].push_back(i);}
   for(int e=0;e<q;e++){
    fill(counts.begin(),counts.end(),0);array<int,Q> mx{};
    for(auto i:buckets[e]){const auto&r=ps[i];rowTests++;auto *ptr=counts.data()+r.line*MAP;for(auto id:compat[r.key]){int c=++ptr[id];if(c>mx[r.line])mx[r.line]=c;}updates+=Q;}
    int raw=0;for(int a:mx)raw+=a;int cap=raw+knownCap[d];combos++;
    if(cap>best){best=cap;bd=d;be=e;braw=raw;}
   }
  }
  if(beta){cout<<",";}cout<<"{\"beta\":"<<beta<<",\"rows\":"<<n<<",\"cap\":"<<best<<",\"d\":"<<bd<<",\"e\":"<<be<<",\"nonzeroSecondCap\":"<<braw<<",\"tested\":"<<(rowTests-before)<<"}"<<flush;
  if(best>global){global=best;gb=beta;gd=bd;ge=be;}
 }
 assert(in.peek()==EOF&&combos==1331&&global==338&&rowTests==1577235&&updates==190845435);
 cout<<"],\"status\":\"PASS\",\"regularCap\":"<<global<<",\"allDiskCap\":"<<global<<",\"maximizer\":["<<gb<<","<<gd<<","<<ge<<"],\"combinations\":"<<combos<<",\"rowTests\":"<<rowTests<<",\"updates\":"<<updates<<"}\n";
}
