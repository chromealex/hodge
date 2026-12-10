#include <array>
#include <algorithm>
#include <cassert>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <vector>
#include <string>
using namespace std;
constexpr int q=11,Q=121,G=14641,P=122;
int m(int x){return (x%11+11)%11;}
const int inv[11]={0,1,6,4,3,9,2,8,7,5,10};
struct Row{uint8_t s,k,u,v,n,y,z;};static_assert(sizeof(Row)==7);
struct Prep{uint8_t s,k,n,piece;uint16_t key;bool zero,consistent;};
int main(int argc,char**argv){
 const bool two=argc==3&&string(argv[2])=="--two";assert(argc==2||two);ifstream in(argv[1],ios::binary);assert(in);
 // For an input (a,b) != 0, output (y,z), store all 121 compatible pairs
 // of scalar restrictions on one 2D spread piece. Index c*121+d.
 vector<array<uint16_t,Q>> compat(G);
 for(int a=0;a<q;a++)for(int b=0;b<q;b++)if(a||b)for(int y=0;y<q;y++)for(int z=0;z<q;z++){
   auto &v=compat[(a*q+b)*Q+y*q+z];int n=0;
   for(int C=0;C<q;C++)for(int D=0;D<q;D++){
    int a0,a1,b0,b1;if(a){a1=C;b1=D;a0=m((y-b*C)*inv[a]);b0=m((z-b*D)*inv[a]);}
    else{a0=C;b0=D;a1=m(y*inv[b]);b1=m(z*inv[b]);}
    assert(m(a*a0+b*a1)==y&&m(a*b0+b*b1)==z);
    v[n++]=(a0*q+a1)*Q+b0*q+b1;
   }assert(n==Q);
 }
 // Restriction of global scalar form A*s+B*k+C*u+D*v to (z,lambda*z).
 vector<uint8_t> restricts(P*G);
 for(int f=0;f<G;f++){
  int a=f/1331,b=f/121%11,c=f/11%11,d=f%11;
  for(int l=0;l<Q;l++){int r=l/q,i=l%q;restricts[l*G+f]=m(a+c*r+d*i)*q+m(b-c*i+d*r);}
  restricts[Q*G+f]=c*q+d; // vertical piece z0=0
 }
 vector<uint16_t> tab(P*G),sumA(G),sumB(G),sumDir(G);
 vector<uint8_t> proj(11*G);
 for(int r=1;r<q;r++)for(int a=0;a<Q;a++)for(int b=0;b<Q;b++)proj[r*G+a*Q+b]=m(a/q+r*(b/q))*q+m(a%q+r*(b%q));
 uint64_t extraDirections=0,extraLookups=0;
 int global=0,ga=0,gd=0,ge=0,globalA=0,globalB=0,combos=0;uint64_t tests=0,updates=0,lookups=0;
 cout<<"{\"byBeta\":[";
 for(int beta=0;beta<q;beta++){
  uint32_t n=0;in.read(reinterpret_cast<char*>(&n),4);assert(in&&n>0);vector<Row> rows(n);in.read(reinterpret_cast<char*>(rows.data()),n*sizeof(Row));assert(in);
  vector<Prep> ps;ps.reserve(n);int s0=0;
  for(auto r:rows){assert(r.s<11&&r.k<11&&r.u<11&&r.v<11&&r.n<11&&r.y<11&&r.z<11);s0+=!r.s;
   if(!(r.s||r.k||r.u||r.v)){ps.push_back({r.s,r.k,r.n,0,0,true,!(r.y||r.z)});continue;}
   int l,a,b;if(r.s||r.k){int norm=m(r.s*r.s+r.k*r.k);assert(norm);int re=m((r.u*r.s+r.v*r.k)*inv[norm]),im=m((r.v*r.s-r.u*r.k)*inv[norm]);assert(m(re*r.s-im*r.k)==r.u&&m(im*r.s+re*r.k)==r.v);l=re*q+im;a=r.s;b=r.k;}else{l=Q;a=r.u;b=r.v;}
   ps.push_back({r.s,r.k,r.n,(uint8_t)l,(uint16_t)((a*q+b)*Q+r.y*q+r.z),false,true});
  }assert(s0==1353);
  int best=0,bd=-1,be=-1,bA=-1,bB=-1,maxA=0,maxB=0,maxIndependent=0;
  for(int d=0;d<q;d++){
   array<vector<int>,q> buckets;vector<int> known;
   for(int i=0;i<(int)ps.size();i++){const auto&r=ps[i];if(r.s)buckets[m((r.n-d*r.k)*inv[r.s])].push_back(i);else if(r.n==m(d*r.k))known.push_back(i);}
   for(int e=0;e<q;e++){
    fill(tab.begin(),tab.end(),0);array<bool,P> active{};int zero=0;int cnt=0;
    auto accum=[&](int i){const auto&r=ps[i];tests++;cnt++;if(r.zero){zero+=r.consistent;return;}active[r.piece]=true;auto *ptr=tab.data()+r.piece*G;for(auto id:compat[r.key])++ptr[id];updates+=Q;};
    for(int i:buckets[e]){accum(i);}for(int i:known){accum(i);}assert(cnt<=1407);
    fill(sumA.begin(),sumA.end(),zero);fill(sumB.begin(),sumB.end(),zero);int independent=zero;
    for(int l=0;l<P;l++)if(active[l]){
     array<uint16_t,Q> ma{},mb{};uint16_t mx=0;auto *t=tab.data()+l*G;
     for(int a=0;a<Q;a++)for(int b=0;b<Q;b++){auto v=t[a*Q+b];ma[a]=max(ma[a],v);mb[b]=max(mb[b],v);mx=max(mx,v);}
     independent+=mx;
     auto *r=restricts.data()+l*G;
     for(int f=0;f<G;f++){sumA[f]+=ma[r[f]];sumB[f]+=mb[r[f]];}lookups+=G;
    }
    int a=*max_element(sumA.begin(),sumA.end()),b=*max_element(sumB.begin(),sumB.end());assert(a<=independent&&b<=independent);
    int cap=min(a,b);combos++;
    // Fix one global linear combination of the two output forms, and
    // relax the other on each spread piece. All 12 projective output
    // directions are covered by A, B and A+r B (r=1,...,10).
    for(int r=1;!two && r<q && cap>best;r++){
     extraDirections++;fill(sumDir.begin(),sumDir.end(),zero);
     const auto *pr=proj.data()+r*G;
     for(int l=0;l<P;l++)if(active[l]){
      array<uint16_t,Q> ma{};auto *t=tab.data()+l*G;
      for(int f=0;f<G;f++)ma[pr[f]]=max(ma[pr[f]],t[f]);
      auto *rr=restricts.data()+l*G;
      for(int f=0;f<G;f++)sumDir[f]+=ma[rr[f]];
      extraLookups+=G;
     }
     cap=min(cap,int(*max_element(sumDir.begin(),sumDir.end())));
    }maxA=max(maxA,a);maxB=max(maxB,b);maxIndependent=max(maxIndependent,independent);
    if(cap>best){best=cap;bd=d;be=e;bA=a;bB=b;}
   }
  }
  if(beta)cout<<",";
  cout<<"{\"beta\":"<<beta<<",\"cap\":"<<best<<",\"d\":"<<bd<<",\"e\":"<<be<<",\"firstGlobalCap\":"<<bA<<",\"secondGlobalCap\":"<<bB<<",\"maxFirst\":"<<maxA<<",\"maxSecond\":"<<maxB<<",\"maxIndependent\":"<<maxIndependent<<"}"<<flush;
  if(best>global){global=best;ga=beta;gd=bd;ge=be;globalA=bA;globalB=bB;}
 }
 assert(in.peek()==EOF&&combos==1331&&global==(two?152:146));
 cout<<"],\"status\":\"PASS\",\"cap\":"<<global<<",\"maximizer\":["<<ga<<","<<gd<<","<<ge<<"],\"firstGlobalCap\":"<<globalA<<",\"secondGlobalCap\":"<<globalB<<",\"combos\":"<<combos<<",\"rowTests\":"<<tests<<",\"updates\":"<<updates<<",\"restrictionLookups\":"<<lookups<<",\"extraDirections\":"<<extraDirections<<",\"extraLookups\":"<<extraLookups<<"}\n";
}
