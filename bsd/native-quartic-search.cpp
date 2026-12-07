#include <algorithm>
#include <array>
#include <bit>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <stdexcept>
#include <string>
#include <vector>
using I=__int128_t; using U=__uint128_t;
struct Model{int n,stage,j,k;std::array<int64_t,5> f;};
static int mod(int64_t x,int m){int r=int(x%m);return r<0?r+m:r;}
static I eval(const Model&m,int64_t a,int64_t b){I v=m.f[0],p=1;for(int j=1;j<=4;j++){p*=b;v=v*a+I(m.f[j])*p;}return v;}
static bool square(I v){if(v<=0)return false;U n=U(v);U x=U(std::sqrt((long double)n));while(x*x>n)--x;while((x+1)*(x+1)<=n)++x;return x*x==n;}
struct Mask{int m,p,count=0;std::vector<uint8_t> good;std::vector<uint64_t> rows;};
static std::vector<Mask> tables(const Model&m,int H){std::vector<Mask> ts;std::vector<int> mods={64,9,25};for(int p=7;p<=199;p++){bool prime=true;for(int q=2;q*q<=p;q++)if(p%q==0){prime=false;break;}if(prime)mods.push_back(p);}for(int k:mods){Mask t; t.m=k;t.p=k==64?2:k==9?3:k==25?5:k;t.good.resize(k*k);std::vector<uint8_t> sq(k);for(int x=0;x<k;x++)sq[x*x%k]=1;std::array<int,5> c;for(int i=0;i<5;i++)c[i]=mod(m.f[i],k);for(int a=0;a<k;a++)for(int b=0;b<k;b++){if(a%t.p==0&&b%t.p==0)continue;int v=c[0],p=1;for(int j=1;j<=4;j++){p=p*b%k;v=(v*a+c[j]*p)%k;}t.good[a*k+b]=sq[v];t.count+=sq[v];}ts.push_back(std::move(t));}std::sort(ts.begin(),ts.end(),[](auto&a,auto&b){return int64_t(a.count)*b.m*b.m<int64_t(b.count)*a.m*a.m;});int W=(2*H+64)/64;for(int i=0;i<10;i++){auto&t=ts[i];int k=t.m;t.rows.resize(k*W);for(int a=0;a<k;a++){std::vector<uint64_t> patt(k);for(int j=0;j<k;j++){uint64_t w=0;for(int z=0;z<64;z++)if(t.good[a*k+(j+z)%k])w|=uint64_t(1)<<z;patt[j]=w;}int j=mod(-H,k);for(int w=0;w<W;w++){t.rows[a*W+w]=patt[j];j=(j+64)%k;}}}return ts;}
static void search(const Model&m,int H,int L){auto ts=tables(m,H);int W=(2*H+64)/64;uint64_t tested=0,roots=0;auto start=std::chrono::steady_clock::now();std::array<const uint64_t*,10> r;std::vector<int> off(ts.size());for(int a=0;a<=H;a++){for(int i=0;i<10;i++)r[i]=&ts[i].rows[(a%ts[i].m)*W];for(size_t i=10;i<ts.size();i++)off[i]=(a%ts[i].m)*ts[i].m;int w0=0,w1=W;if(a<=L&&L>0){/* skip words entirely inside inner box */}for(int w=w0;w<w1;w++){if(a<=L&&L>0&&64*w-H>=-L&&64*w+63-H<=L)continue;uint64_t v=r[0][w]&r[1][w]&r[2][w];if(!v)continue;v&=r[3][w]&r[4][w];if(!v)continue;v&=r[5][w]&r[6][w];if(!v)continue;v&=r[7][w]&r[8][w]&r[9][w];while(v){int bit=std::countr_zero(v);v&=v-1;int b=64*w+bit-H;if(b>H||(a<=L&&L>0&&std::abs(b)<=L))continue;bool good=true;for(size_t i=10;i<ts.size();i++){const auto&t=ts[i];if(!t.good[off[i]+mod(b,t.m)]){good=false;break;}}if(!good||std::gcd(a,std::abs(b))!=1)continue;tested++;if(square(eval(m,a,b))){roots++;std::cout<<"ROOT "<<m.n<<" "<<m.stage<<" "<<m.j<<" "<<m.k<<" "<<a<<" "<<b<<"\n";}}}}auto ms=std::chrono::duration_cast<std::chrono::milliseconds>(std::chrono::steady_clock::now()-start).count();std::cout<<"DONE "<<m.n<<" "<<m.stage<<" "<<m.j<<" "<<m.k<<" "<<H<<" "<<L<<" "<<tested<<" "<<roots<<" "<<ms<<std::endl;}
int main(int argc,char**argv){try{if(argc!=3)throw std::runtime_error("usage: native HEIGHT LOWER < models.txt");int H=std::stoi(argv[1]),L=std::stoi(argv[2]);if(H<1||H>131072||L<0||L>=H)throw std::runtime_error("invalid bounds");Model m;while(std::cin>>m.n>>m.stage>>m.j>>m.k){for(auto&c:m.f){if(!(std::cin>>c)||c<=-1000000000||c>=1000000000)throw std::runtime_error("coefficient range");}search(m,H,L);}if(!std::cin.eof())throw std::runtime_error("invalid model");}catch(const std::exception&e){std::cerr<<e.what()<<"\n";return 1;}}
