#include <array>
#include <vector>
#include <algorithm>
#include <cassert>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <string>
using namespace std;
constexpr int q=11,Q=121,G=14641;
int m(int x){return (x%11+11)%11;}
const int iv[q]={0,1,6,4,3,9,2,8,7,5,10};
struct Row{uint8_t s,k,u,v,n,y,z;}; static_assert(sizeof(Row)==7);
struct R{uint8_t uv,y;};
struct Res{int beta,d,e,n,cap,map;};
static uint8_t minusPair[Q][Q], plusPair[Q][Q], mulPair[q][Q], val[G][Q];
int main(int argc,char**argv){
 assert(argc==5);int ib=stoi(argv[2]),idd=stoi(argv[3]),ie=stoi(argv[4]);
 ifstream in(argv[1],ios::binary);assert(in);
 for(int a=0;a<Q;a++)for(int b=0;b<Q;b++){minusPair[a][b]=q*m(a/q-b/q)+m(a%q-b%q);plusPair[a][b]=q*m(a/q+b/q)+m(a%q+b%q);}
 for(int a=0;a<q;a++)for(int b=0;b<Q;b++)mulPair[a][b]=q*m(a*(b/q))+m(a*(b%q));
 for(int f=0;f<G;f++)for(int x=0;x<Q;x++)val[f][x]=plusPair[mulPair[x/q][f/Q]][mulPair[x%q][f%Q]];
 vector<vector<Row>> input(q);for(auto &rs:input){uint32_t n=0;in.read(reinterpret_cast<char*>(&n),4);assert(in&&n>0);rs.resize(n);in.read(reinterpret_cast<char*>(rs.data()),n*sizeof(Row));assert(in);}assert(in.peek()==EOF);
 vector<Res> results(1331); static uint8_t ev[G][12];for(int f=0;f<G;f++)for(int l=0;l<12;l++)ev[f][l]=l==11?f%Q:plusPair[f/Q][mulPair[l][f%Q]];
 for(int id=0;id<1331;id++){
  int beta=id/121,d=id/11%11,e=id%11;if(beta!=ib||d!=idd||e!=ie)continue;
  array<vector<R>,13> groups;int zero=0,n=0;
  for(auto r:input[beta]){assert(r.s<q&&r.k<q&&r.u<q&&r.v<q&&r.n<q&&r.y<q&&r.z<q);if(r.n!=m(d*r.k+e*r.s))continue;n++;
   if(!(r.s||r.k||r.u||r.v)){zero+=!(r.y||r.z);continue;}
   if(!(r.s||r.k)){groups[12].push_back({uint8_t(r.u*q+r.v),uint8_t(r.y*q+r.z)});continue;}
   int f=iv[r.s?r.s:r.k],line=r.s?m(r.k*f):11;
   groups[line].push_back({uint8_t(m(r.u*f)*q+m(r.v*f)),uint8_t(m(r.y*f)*q+m(r.z*f))});
  }assert(n<=1407);int best=0,bf=-1;
  vector<int> maxima(G),args(G);
  #pragma omp parallel for schedule(static)
  for(int f=0;f<G;f++){
   const auto *v=val[f];int fixed=zero;for(auto r:groups[12])fixed+=v[r.uv]==r.y;
   uint16_t cnt[12][Q]={};for(int l=0;l<12;l++)for(auto r:groups[l])cnt[l][minusPair[r.y][v[r.uv]]]++;
   int best=0,arg=0;for(int g=0;g<G;g++){int score=fixed;for(int l=0;l<12;l++)score+=cnt[l][ev[g][l]];if(score>best){best=score;arg=g;}}
   maxima[f]=best;args[f]=arg;
  }
  bf=max_element(maxima.begin(),maxima.end())-maxima.begin();best=maxima[bf];int g=args[bf];
  int direct=0;for(auto r:input[beta]){if(r.n!=m(d*r.k+e*r.s))continue;int lhs=plusPair[plusPair[mulPair[r.s][g/Q]][mulPair[r.k][g%Q]]][plusPair[mulPair[r.u][bf/Q]][mulPair[r.v][bf%Q]]];direct+=lhs==r.y*q+r.z;}assert(direct==best);
  cerr<<"direct full maps="<<uint64_t(G)*G<<" max="<<best<<" shared="<<bf<<" quotient="<<g<<" verified="<<direct<<"\n";
  results[id]={beta,d,e,n,best,bf};
 }
 int maxcap=0;vector<int> byBeta(q);cout<<"{\"results\":[";bool first=true;
 for(auto r:results){if(!r.n)continue;if(!first)cout<<",";first=false;cout<<"["<<r.beta<<","<<r.d<<","<<r.e<<","<<r.n<<","<<r.cap<<","<<r.map<<"]";byBeta[r.beta]=max(byBeta[r.beta],r.cap);maxcap=max(maxcap,r.cap);}
 cout<<"],\"byBeta\":[";for(int b=0;b<q;b++){if(b)cout<<",";cout<<byBeta[b];}cout<<"],\"cap\":"<<maxcap<<",\"status\":\"PASS\"}\n";
}
