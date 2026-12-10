#include <array>
#include <vector>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <cassert>
#include <algorithm>
#include <omp.h>
using namespace std;
constexpr int p=980893;
int m(int64_t x){return (x%p+p)%p;}
int iv[p];
struct Row{uint32_t t,a,b,S; int v[3][14];};static_assert(sizeof(Row)==184);
struct Fast{uint32_t id;int v[4][3];};
int diffRank(const Row&a,const Row&b,const Row* c=nullptr){
 int d[6][11]{};int n=c?6:3;for(int i=0;i<3;i++)for(int j=0;j<11;j++){d[i][j]=m(int64_t(b.v[i][j+3])-a.v[i][j+3]);if(c)d[i+3][j]=m(int64_t(c->v[i][j+3])-a.v[i][j+3]);}
 int r=0;for(int j=0;j<11&&r<4&&r<n;j++){int k=r;while(k<n&&!d[k][j])k++;if(k==n)continue;for(int l=j;l<11;l++)swap(d[k][l],d[r][l]);int u=iv[d[r][j]];for(int l=j;l<11;l++)d[r][l]=m(int64_t(d[r][l])*u);for(int k=r+1;k<n;k++){int s=d[k][j];if(s)for(int l=j;l<11;l++)d[k][l]=m(d[k][l]-int64_t(s)*d[r][l]);}r++;}return r;
}
struct Minors{int den,num;};
Minors minors(const Fast&a,const Fast&b){
 int64_t x0=b.v[0][0]-a.v[0][0],x1=b.v[0][1]-a.v[0][1],x2=b.v[0][2]-a.v[0][2];
 int64_t y0=b.v[1][0]-a.v[1][0],y1=b.v[1][1]-a.v[1][1],y2=b.v[1][2]-a.v[1][2];
 int64_t c0=x1*y2-x2*y1,c1=x2*y0-x0*y2,c2=x0*y1-x1*y0;
 int64_t d=c0*(b.v[2][0]-a.v[2][0])+c1*(b.v[2][1]-a.v[2][1])+c2*(b.v[2][2]-a.v[2][2]);
 if(d%p==0)return{0,0};
 int64_t n=c0*(b.v[3][0]-a.v[3][0])+c1*(b.v[3][1]-a.v[3][1])+c2*(b.v[3][2]-a.v[3][2]);return {m(d),m(n)};
}
int minor2(const Fast&a,const Fast&b){
 int64_t x0=b.v[0][0]-a.v[0][0],x1=b.v[0][1]-a.v[0][1],x2=b.v[0][2]-a.v[0][2];
 int64_t y0=b.v[2][0]-a.v[2][0],y1=b.v[2][1]-a.v[2][1],y2=b.v[2][2]-a.v[2][2];
 int64_t c0=x1*y2-x2*y1,c1=x2*y0-x0*y2,c2=x0*y1-x1*y0;
 return m(c0*(b.v[3][0]-a.v[3][0])+c1*(b.v[3][1]-a.v[3][1])+c2*(b.v[3][2]-a.v[3][2]));
}
int main(int argc,char**argv){assert(argc==3);int mode=stoi(argv[2]);assert(mode>=-1&&mode<=1);ifstream in(argv[1],ios::binary);uint32_t n=0;in.read((char*)&n,4);assert(n==158267);vector<Row> rs(n);in.read((char*)rs.data(),sizeof(Row)*n);assert(in&&in.peek()==EOF);
 iv[1]=1;for(int i=2;i<p;i++)iv[i]=m(-int64_t(p/i)*iv[p%i]);
 vector<Fast> fast;for(uint32_t i=0;i<n;i++){auto&r=rs[i];for(int j=0;j<3;j++)for(int k=0;k<14;k++)assert(r.v[j][k]>=0&&r.v[j][k]<p);assert(r.S<11);
  for(int j=0;j<3;j++)for(int k=0;k<2;k++)assert(r.v[j][k]==(j==k));
  for(int j=0;j<3;j++){r.v[j][2]=m(r.v[j][2]+r.v[j][4]);}assert(r.v[2][2]);int z=iv[r.v[2][2]];for(int j=0;j<14;j++)r.v[2][j]=m(int64_t(r.v[2][j])*z);for(int k=0;k<2;k++){int z=r.v[k][2];for(int j=0;j<14;j++)r.v[k][j]=m(r.v[k][j]-int64_t(z)*r.v[2][j]);}
  for(int j=0;j<3;j++)for(int k=0;k<3;k++)assert(r.v[j][k]==(j==k));
  if(mode>=0&&int(r.S%2)!=mode){continue;}Fast f{};f.id=i;for(int j=0;j<4;j++)for(int k=0;k<3;k++)f.v[j][k]=r.v[k][j+3];fast.push_back(f);
 }
 uint64_t pairs=0,zeroDen=0,collisions=0,secondMatches=0,degTests=0,lowRank=0,lowTests=0,edges=0;vector<array<uint32_t,3>> triples;int nn=fast.size();double start=omp_get_wtime();
#pragma omp parallel reduction(+:pairs,zeroDen,collisions,secondMatches,degTests,lowRank,lowTests,edges)
 {
 vector<uint64_t> slots(p);vector<uint32_t> next(nn),den(nn);vector<int> deg,low;
 auto test=[&](int i,int j,int k){if(diffRank(rs[fast[i].id],rs[fast[j].id],&rs[fast[k].id])<=3){edges++;
#pragma omp critical
 triples.push_back({fast[i].id,fast[j].id,fast[k].id});}};
#pragma omp for schedule(dynamic,32)
 for(int i=0;i<nn;i++){
  const Fast&a=fast[i];uint64_t stamp=uint64_t(i+1)<<32;deg.clear();low.clear();
  for(int j=i+1;j<nn;j++){
   const Fast&b=fast[j];auto v=minors(a,b);pairs++;
   if(!v.den){zeroDen++;deg.push_back(j);if(diffRank(rs[a.id],rs[b.id])<3){lowRank++;low.push_back(j);}continue;}
   int key=m(int64_t(v.num)*iv[v.den]);den[j]=v.den;uint64_t old=slots[key];int head=(old>>32)==uint32_t(i+1)?int(uint32_t(old)):-1;
   next[j]=head<0?UINT32_MAX:uint32_t(head);slots[key]=stamp|uint32_t(j);
   if(head<0){continue;}int n2=minor2(a,b);for(uint32_t k=head;k!=UINT32_MAX;k=next[k]){collisions++;int n3=minor2(a,fast[k]);if(m(int64_t(n2)*den[k]-int64_t(n3)*v.den))continue;secondMatches++;test(i,j,k);}
  }
  for(size_t j=0;j<deg.size();j++)for(size_t k=0;k<j;k++){degTests++;test(i,deg[j],deg[k]);}
  for(int j:low)for(int k=i+1;k<nn;k++){if(k==j||binary_search(deg.begin(),deg.end(),k))continue;lowTests++;test(i,j,k);}
 }
 }
 assert(pairs==uint64_t(nn)*(nn-1)/2);assert(edges==triples.size());
 cout<<"{\"status\":\"PASS\",\"mode\":"<<mode<<",\"n\":"<<nn<<",\"pairs\":"<<pairs<<",\"zeroDen\":"<<zeroDen<<",\"collisions\":"<<collisions<<",\"secondMatches\":"<<secondMatches<<",\"degTests\":"<<degTests<<",\"lowRank\":"<<lowRank<<",\"lowTests\":"<<lowTests<<",\"compatible\":"<<edges<<",\"triples\":[";bool first=true;for(auto a:triples){if(!first)cout<<",";first=false;cout<<"[";for(int k=0;k<3;k++){if(k)cout<<",";auto&r=rs[a[k]];cout<<"["<<r.t<<","<<r.a<<","<<r.b<<"]";}cout<<"]";}cout<<"]}\n";cerr<<"seconds "<<omp_get_wtime()-start<<"\n";
}
