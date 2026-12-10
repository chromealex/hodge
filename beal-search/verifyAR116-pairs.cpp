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
struct R{uint32_t t,a,b; int v[4][14];};static_assert(sizeof(R)==236);
struct Fast{int v[9];uint32_t id;};
int inv[p];
int rank8(const R&a,const R&b){int d[8][14];for(int i=0;i<4;i++)for(int j=0;j<14;j++){d[i][j]=a.v[i][j];d[i+4][j]=b.v[i][j];}int r=0;for(int j=0;j<14&&r<7;j++){int k=r;while(k<8&&!d[k][j])k++;if(k==8)continue;for(int l=j;l<14;l++)swap(d[k][l],d[r][l]);int u=inv[d[r][j]];for(int l=j;l<14;l++)d[r][l]=m(int64_t(d[r][l])*u);for(int k=r+1;k<8;k++){int s=d[k][j];if(s)for(int l=j;l<14;l++)d[k][l]=m(d[k][l]-int64_t(s)*d[r][l]);}r++;}return r;}
int main(int argc,char**argv){assert(argc==2);ifstream in(argv[1],ios::binary);uint32_t n=0;in.read((char*)&n,4);assert(n==158267);vector<R> rs(n);in.read((char*)rs.data(),sizeof(R)*n);assert(in&&in.peek()==EOF);inv[1]=1;for(int i=2;i<p;i++)inv[i]=m(-int64_t(p/i)*inv[p%i]);vector<Fast> fast;vector<uint32_t> exc;for(uint32_t i=0;i<n;i++){auto&r=rs[i];for(int j=0;j<4;j++)for(int k=0;k<14;k++)assert(r.v[j][k]>=0&&r.v[j][k]<p);bool ok=true;for(int j=0;j<4;j++)for(int k=0;k<4;k++)ok&=r.v[j][k]==(j==k);if(!ok){exc.push_back(i);continue;}Fast f{};f.id=i;for(int j=0;j<3;j++)for(int k=0;k<3;k++)f.v[j*3+k]=r.v[j][k+4];fast.push_back(f);}assert(exc.size()==21&&fast.size()==158246);
uint64_t total=0,fallback=0,edges=0;vector<pair<uint32_t,uint32_t>> es;double start=omp_get_wtime();
#pragma omp parallel for schedule(dynamic,64) reduction(+:total,fallback,edges)
for(int i=0;i<(int)fast.size();i++){const auto&a=fast[i];for(int j=i+1;j<(int)fast.size();j++){const auto&b=fast[j];int64_t x=a.v[0]-b.v[0],y=a.v[1]-b.v[1],z=a.v[2]-b.v[2],d=a.v[3]-b.v[3],e=a.v[4]-b.v[4],f=a.v[5]-b.v[5],g=a.v[6]-b.v[6],h=a.v[7]-b.v[7],k=a.v[8]-b.v[8];int64_t det=x*(e*k-f*h)-y*(d*k-f*g)+z*(d*h-e*g);total++;if(det%p)continue;fallback++;if(rank8(rs[a.id],rs[b.id])<7){edges++;
#pragma omp critical
es.emplace_back(a.id,b.id);}}}
cerr<<"fast seconds "<<omp_get_wtime()-start<<" fallback "<<fallback<<" edges "<<edges<<"\n";
#pragma omp parallel for schedule(dynamic,1) reduction(+:total,fallback,edges)
for(int k=0;k<(int)exc.size();k++){uint32_t i=exc[k];for(uint32_t j=0;j<n;j++){if(j==i)continue;if(j<i&&binary_search(exc.begin(),exc.end(),j))continue;total++;fallback++;if(rank8(rs[i],rs[j])<7){edges++;
#pragma omp critical
es.emplace_back(min(i,j),max(i,j));}}}
assert(total==uint64_t(n)*(n-1)/2&&edges==es.size());sort(es.begin(),es.end());assert(adjacent_find(es.begin(),es.end())==es.end());cout<<"{\"status\":\"PASS\",\"n\":"<<n<<",\"pairs\":"<<total<<",\"fallback\":"<<fallback<<",\"edges\":"<<edges<<",\"compatible\":[";bool first=true;for(auto [i,j]:es){if(!first)cout<<",";first=false;cout<<"[["<<rs[i].t<<","<<rs[i].a<<","<<rs[i].b<<"],["<<rs[j].t<<","<<rs[j].a<<","<<rs[j].b<<"]]";}cout<<"]}\n";cerr<<"seconds "<<omp_get_wtime()-start<<"\n";
}
