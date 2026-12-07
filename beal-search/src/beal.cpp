#include <algorithm>
#include <array>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <limits>
#include <map>
#include <numeric>
#include <stdexcept>
#include <string>
#include <unordered_map>
#include <vector>
using U=__uint128_t; using B=uint64_t;
std::string str(U n){if(!n)return "0";std::string s;while(n){s+=char('0'+n%10);n/=10;}std::reverse(s.begin(),s.end());return s;}
U parse(const std::string&s){U n=0;if(s.empty())throw std::runtime_error("empty integer");for(char c:s){if(c<'0'||c>'9'||n>(~U(0)-(c-'0'))/10)throw std::runtime_error("invalid integer: "+s);n=n*10+c-'0';}return n;}
B parsebase(const std::string&s){U n=parse(s);if(n>std::numeric_limits<B>::max())throw std::runtime_error("base overflow");return B(n);}
int cmp(B b,int e,U n){if(b==0)return n? -1:0;U v=1,cap=n/b;for(int i=0;i<e;i++){if(v>cap)return 1;v*=b;}return (v>n)-(v<n);}
U power(B b,int e){U v=1;for(int i=0;i<e;i++)v*=b;return v;} // callers ensure bounded power
B root(U n,int e){if(!n)return 0;B lo=1,hi=2;while(cmp(hi,e,n)<=0){lo=hi;hi*=2;}while(hi-lo>1){B mid=lo+(hi-lo)/2;if(cmp(mid,e,n)<=0)lo=mid;else hi=mid;}return lo;}
int modpow(int a,int e,int m){int r=1;while(e){if(e&1)r=int((int64_t)r*a%m);a=int((int64_t)a*a%m);e>>=1;}return r;}
bool prime(int x){if(x<2)return false;for(int i=2;i*i<=x;i++)if(x%i==0)return false;return true;}
int norm(int x,int m){x%=m;return x<0?x+m:x;}
struct Sieve{int m=1,si,so;std::vector<uint8_t> good;std::vector<int> ip;std::vector<std::pair<int,std::vector<uint8_t>>> extra;std::unordered_map<int,std::vector<int>> cache;
 Sieve(int e,int ei,int si_,int so_,bool plain):si(si_),so(so_){std::vector<int> factors;if(!plain){if(e==2)factors={16,3,5,7};else if(e==3)factors={9,7,13,19};else if(e==4)factors={16,5,13,17};else {for(int p=2;p<=1000;p++)if(prime(p)&&std::gcd(e,p-1)>1&&m<=50000/p){factors.push_back(p);m*=p;}m=1;}}
 for(int f:factors){m*=f;}good.assign(m,1);ip.resize(m);for(int f:factors){std::vector<uint8_t> ok(f);for(int r=0;r<f;r++)ok[modpow(r,e,f)]=1;for(int r=0;r<m;r++)good[r]&=ok[r%f];}for(int r=0;r<m;r++)ip[r]=norm(si*modpow(r,ei,m),m);
 if(!plain)for(int p=2;p<=1000&&extra.size()<8;p++)if(prime(p)&&std::gcd(e,p-1)>1&&m%p){std::vector<uint8_t> ok(p);for(int r=0;r<p;r++)ok[modpow(r,e,p)]=1;extra.emplace_back(p,std::move(ok));}}
 const std::vector<int>& allowed(U v){int k=norm(so*int(v%m),m);auto it=cache.find(k);if(it!=cache.end())return it->second;if(cache.size()>=256)cache.clear();std::vector<int> a;for(int r=0;r<m;r++)if(good[(k+ip[r])%m])a.push_back(r);return cache.emplace(k,std::move(a)).first->second;}
 bool pass(U v)const{for(const auto& [p,ok]:extra)if(!ok[int(v%p)])return false;return true;}
};
struct Options{U n=1000000000000ULL;std::array<int,3> e={3,4,13};B start=1,end=std::numeric_limits<B>::max();bool ordered=false,plain=false,nonprimitive=false;};
void search(const Options&o,std::array<int,3> e){auto t=std::chrono::steady_clock::now();std::array<int,3> ids={0,1,2};std::stable_sort(ids.begin(),ids.end(),[&](int a,int b){return e[a]<e[b];});int k=ids[0],i=ids[1],j=ids[2];auto sign=[&](int idx){return k==2||idx==2?1:-1;};int si=sign(i),so=sign(j);B imax=root(o.n,e[i]),jmax=root(o.n,e[j]),lo=o.start,hi=std::min(jmax,o.end);Sieve sieve(e[k],e[i],si,so,o.plain);std::vector<U> ip;if(imax<=5000000){ip.resize(imax+1);for(B b=1;b<=imax;b++)ip[b]=power(b,e[i]);}U rectangle=hi>=lo?U(hi-lo+1)*imax:0,visits=0,range=0,filtered=0,coprime=0,checks=0;std::vector<std::array<B,3>> hits;
 for(B a=lo;a<=hi;a++){U op=power(a,e[j]);const auto& allowed=sieve.allowed(op);for(int r:allowed){B b=r?B(r):B(sieve.m);for(;b<=imax;b+=sieve.m){++visits;U v=ip.empty()?power(b,e[i]):ip[b],w;if(si==1&&so==1){if(v>o.n-op)continue;w=v+op;}else if(si==1){if(v<=op)continue;w=v-op;}else{if(op<=v)continue;w=op-v;}++range;if(!sieve.pass(w))continue;++filtered;if(!o.nonprimitive&&std::gcd(a,b)!=1)continue;++coprime;B c=root(w,e[k]);++checks;if(cmp(c,e[k],w)!=0)continue;std::array<B,3> bases{};bases[i]=b;bases[j]=a;bases[k]=c;if(e[0]==e[1]&&bases[0]>bases[1])continue;if(!o.nonprimitive&&std::gcd(std::gcd(bases[0],bases[1]),bases[2])!=1)throw std::runtime_error("unexpected nonprimitive result");if(power(bases[0],e[0])+power(bases[1],e[1])!=power(bases[2],e[2]))throw std::runtime_error("internal verification failed");hits.push_back(bases);}}}
 double seconds=std::chrono::duration<double>(std::chrono::steady_clock::now()-t).count();std::cout<<"{\"signature\":["<<e[0]<<","<<e[1]<<","<<e[2]<<"],\"limit\":\""<<str(o.n)<<"\",\"missing_index\":"<<k<<",\"inner_index\":"<<i<<",\"outer_index\":"<<j<<",\"inner_max\":"<<imax<<",\"outer_start\":"<<lo<<",\"outer_end\":"<<hi<<",\"outer_max\":"<<jmax<<",\"wheel\":"<<sieve.m<<",\"extra_moduli\":[";for(size_t z=0;z<sieve.extra.size();z++)std::cout<<(z?",":"")<<sieve.extra[z].first;std::cout<<"],\"pair_space\":\""<<str(rectangle)<<"\",\"wheel_visits\":\""<<str(visits)<<"\",\"in_range\":\""<<str(range)<<"\",\"sieve_survivors\":\""<<str(filtered)<<"\",\"gcd_survivors\":\""<<str(coprime)<<"\",\"root_checks\":\""<<str(checks)<<"\",\"primitive_only\":"<<(o.nonprimitive?"false":"true")<<",\"seconds\":"<<seconds<<",\"hits\":[";for(size_t z=0;z<hits.size();z++){auto b=hits[z];std::cout<<(z?",":"")<<"["<<b[0]<<","<<b[1]<<","<<b[2]<<"]";}std::cout<<"]}"<<std::endl;}
int main(int argc,char**argv){try{Options o;for(int a=1;a<argc;a++){std::string s=argv[a];auto arg=[&](){if(++a>=argc)throw std::runtime_error("missing argument");return std::string(argv[a]);};if(s=="--limit")o.n=parse(arg());else if(s=="--signature"){for(int& e:o.e){U v=parse(arg());if(v<2||v>127)throw std::runtime_error("exponent must be 2..127");e=int(v);}}else if(s=="--outer-start")o.start=parsebase(arg());else if(s=="--outer-end")o.end=parsebase(arg());else if(s=="--ordered")o.ordered=true;else if(s=="--plain")o.plain=true;else if(s=="--allow-nonprimitive")o.nonprimitive=true;else throw std::runtime_error("unknown argument: "+s);}if(o.n<1||o.n>parse("1000000000000000000000000000000000000")||o.start<1||o.start>o.end)throw std::runtime_error("invalid bounds (limit 1..10^36)");if(o.ordered){search(o,o.e);}else{std::sort(o.e.begin(),o.e.end());std::vector<std::array<int,3>> es;for(int r=0;r<3;r++){std::array<int,3> e{};int at=0;for(int q=0;q<3;q++)if(q!=r)e[at++]=o.e[q];e[2]=o.e[r];if(std::find(es.begin(),es.end(),e)==es.end())es.push_back(e);}for(auto e:es)search(o,e);}return 0;}catch(const std::exception&e){std::cerr<<e.what()<<'\n';return 2;}}
