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
static uint8_t evalAB[G][12];
int main(int argc,char**argv){
 assert(argc==3||argc==4);int threshold=stoi(argv[2]),only=argc==4?stoi(argv[3]):-1;assert(threshold>=1&&threshold<=100);
 ifstream in(argv[1],ios::binary);assert(in);
 for(int a=0;a<Q;a++)for(int b=0;b<Q;b++){minusPair[a][b]=q*m(a/q-b/q)+m(a%q-b%q);plusPair[a][b]=q*m(a/q+b/q)+m(a%q+b%q);}
 for(int a=0;a<q;a++)for(int b=0;b<Q;b++)mulPair[a][b]=q*m(a*(b/q))+m(a*(b%q));
 for(int f=0;f<G;f++)for(int x=0;x<Q;x++)val[f][x]=plusPair[mulPair[x/q][f/Q]][mulPair[x%q][f%Q]];
 for(int f=0;f<G;f++)for(int l=0;l<12;l++)evalAB[f][l]=l==11?f%Q:plusPair[f/Q][mulPair[l][f%Q]];
 vector<vector<Row>> input(q);for(auto &rs:input){uint32_t n=0;in.read(reinterpret_cast<char*>(&n),4);assert(in&&n>0);rs.resize(n);in.read(reinterpret_cast<char*>(rs.data()),n*sizeof(Row));assert(in);}assert(in.peek()==EOF);
 vector<Res> results(1331);vector<array<uint64_t,3>> stats(1331);
 #pragma omp parallel for schedule(dynamic,1)
 for(int id=0;id<1331;id++){
  int beta=id/121,d=id/11%11,e=id%11;if(only>=0&&beta!=only)continue;
  array<vector<R>,13> groups;int zero=0,n=0;
  for(auto r:input[beta]){assert(r.s<q&&r.k<q&&r.u<q&&r.v<q&&r.n<q&&r.y<q&&r.z<q);if(r.n!=m(d*r.k+e*r.s))continue;n++;
   if(!(r.s||r.k||r.u||r.v)){zero+=!(r.y||r.z);continue;}
   if(!(r.s||r.k)){groups[12].push_back({uint8_t(r.u*q+r.v),uint8_t(r.y*q+r.z)});continue;}
   int f=iv[r.s?r.s:r.k],line=r.s?m(r.k*f):11;
   groups[line].push_back({uint8_t(m(r.u*f)*q+m(r.v*f)),uint8_t(m(r.y*f)*q+m(r.z*f))});
  }assert(n<=1407);int best=0,bf=-1;uint64_t heavy=0,pairs=0,hits=0;
  for(int f=0;f<G;f++){
   const auto *v=val[f];int fixed=zero;
   for(auto r:groups[12])fixed+=v[r.uv]==r.y;
   uint16_t counts[12][Q]={};int mx[12]={};int cap=fixed;
   for(int line=0;line<12;line++){
    for(auto r:groups[line]){int idx=minusPair[r.y][v[r.uv]];mx[line]=max(mx[line],int(++counts[line][idx]));}
    cap+=mx[line];
   }
   if(cap<threshold)continue;
   heavy++;
   int order[12];for(int i=0;i<12;i++)order[i]=i;
   sort(order,order+12,[&](int a,int b){return mx[a]>mx[b];});
   int a=order[0],b=order[1],budget=cap-threshold;
   for(int y=0;y<Q;y++){
    int loss1=mx[a]-counts[a][y];if(loss1>budget)continue;
    for(int z=0;z<Q;z++){
     int loss=loss1+mx[b]-counts[b][z];if(loss>budget)continue;
     int A,B;if(a==11){B=y;A=minusPair[z][mulPair[b][B]];}else if(b==11){B=z;A=minusPair[y][mulPair[a][B]];}else{B=mulPair[iv[m(b-a)]][minusPair[z][y]];A=minusPair[y][mulPair[a][B]];}
     const auto *ev=evalAB[A*Q+B];pairs++;
     for(int j=2;j<12&&loss<=budget;j++){int l=order[j];loss+=mx[l]-counts[l][ev[l]];}
     if(loss<=budget){hits++;int score=cap-loss;if(score>best){best=score;bf=f;}}
    }
   }
  }
  stats[id]={heavy,pairs,hits};
  results[id]={beta,d,e,n,best,bf};
 }
 int maxcap=0;array<uint64_t,3> tot{};for(auto a:stats)for(int j=0;j<3;j++)tot[j]+=a[j];vector<int> byBeta(q);cout<<"{\"results\":[";bool first=true;
 for(auto r:results){if(!r.n)continue;if(!first)cout<<",";first=false;cout<<"["<<r.beta<<","<<r.d<<","<<r.e<<","<<r.n<<","<<r.cap<<","<<r.map<<"]";byBeta[r.beta]=max(byBeta[r.beta],r.cap);maxcap=max(maxcap,r.cap);}
 cout<<"],\"byBeta\":[";for(int b=0;b<q;b++){if(b)cout<<",";cout<<byBeta[b];}cout<<"],\"cap\":"<<maxcap<<",\"threshold\":"<<threshold<<",\"heavy\":"<<tot[0]<<",\"pairs\":"<<tot[1]<<",\"hits\":"<<tot[2]<<",\"status\":\"PASS\"}\n";
}
