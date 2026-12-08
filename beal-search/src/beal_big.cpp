#include <boost/multiprecision/cpp_int.hpp>
#include <algorithm>
#include <array>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <stdexcept>
#include <string>
#include <unordered_map>
#include <vector>
using Z = boost::multiprecision::cpp_int;
using Sig = std::array<int,3>;
using Bases = std::array<Z,3>;

Z parse(const std::string& s) {
    if (s.empty()) throw std::runtime_error("empty integer");
    Z n = 0;
    for (char c : s) {
        if (c < '0' || c > '9') throw std::runtime_error("invalid integer: " + s);
        n *= 10; n += c-'0';
    }
    return n;
}
Z power(Z b, int e) {
    Z r = 1;
    while (e) { if (e & 1) r *= b; e >>= 1; if (e) b *= b; }
    return r;
}
Z root(const Z& n, int e) {
    if (n == 0) return 0;
    const auto bits = boost::multiprecision::msb(n) + 1;
    Z lo = 1, hi = Z(1) << ((bits-1)/e+1);
    while (hi-lo > 1) {
        Z mid = (lo+hi)/2;
        if (power(mid,e) <= n) lo = mid; else hi = mid;
    }
    return lo;
}
Z gcd(Z a, Z b) { while (b != 0) { Z r = a%b; a = b; b = r; } return a; }
int mod(const Z& n,int m) { return (n%m).convert_to<int>(); }
int norm(int n,int m) { n %= m; return n<0?n+m:n; }
int mpow(int a,int e,int m) {
    int r=1%m;
    while(e) { if(e&1) r=int(int64_t(r)*a%m); a=int(int64_t(a)*a%m); e>>=1; }
    return r;
}
bool prime(int x) { if(x<2)return false; for(int i=2;i*i<=x;i++)if(x%i==0)return false;return true; }
struct Sieve {
    int m=1, so;
    std::vector<uint8_t> good;
    std::vector<int> ip;
    std::vector<std::pair<int,std::vector<uint8_t>>> extra;
    std::unordered_map<int,std::vector<int>> cache;
    Sieve(int e,int ei,int si,int so_,bool plain):so(so_) {
        std::vector<int> factors;
        if(!plain) {
            if(e==2) factors={16,3,5,7};
            else if(e==3) factors={9,7,13,19};
            else if(e==4) factors={16,5,13,17};
            else { int product=1; for(int p=2;p<=1000;p++) if(prime(p)&&std::gcd(e,p-1)>1&&product<=50000/p){factors.push_back(p);product*=p;} }
        }
        for(int f:factors)m*=f;
        good.assign(m,1); ip.resize(m);
        for(int f:factors) {
            std::vector<uint8_t> ok(f);
            for(int r=0;r<f;r++)ok[mpow(r,e,f)]=1;
            for(int r=0;r<m;r++)good[r]&=ok[r%f];
        }
        for(int r=0;r<m;r++)ip[r]=norm(si*mpow(r,ei,m),m);
        if(!plain)for(int p=2;p<=1000&&extra.size()<8;p++)if(prime(p)&&std::gcd(e,p-1)>1&&m%p){
            std::vector<uint8_t> ok(p);for(int r=0;r<p;r++)ok[mpow(r,e,p)]=1;
            extra.emplace_back(p,std::move(ok));
        }
    }
    const std::vector<int>& allowed(const Z& v) {
        int key=norm(so*mod(v,m),m);
        auto it=cache.find(key);if(it!=cache.end())return it->second;
        if(cache.size()>=256)cache.clear();
        std::vector<int> a;for(int r=0;r<m;r++)if(good[(key+ip[r])%m])a.push_back(r);
        return cache.emplace(key,std::move(a)).first->second;
    }
    bool pass(const Z& w)const {for(const auto& [p,ok]:extra)if(!ok[mod(w,p)])return false;return true;}
};
#ifdef BEAL_SCREEN
#include "screen_search.hpp"
#endif
struct Options {
    Z n=1000000000000ULL, il=1, ih=0, ol=1, oh=0;
    Sig e={3,4,13};
    bool ordered=false, plain=false, nonprimitive=false, window=false;
#ifdef BEAL_SCREEN
#ifdef BEAL_METAL
    std::string mode="audit";
#else
    std::string mode="cpu";
#endif
    bool required=false;
#endif
};
void search(const Options& o,const Sig& e) {
    auto t=std::chrono::steady_clock::now();
    Sig ids={0,1,2};std::stable_sort(ids.begin(),ids.end(),[&](int a,int b){return e[a]<e[b];});
    int k=ids[0],i=ids[1],j=ids[2];
    auto sign=[&](int idx){return k==2||idx==2?1:-1;};
    int si=sign(i),so=sign(j);
    Z imax=root(o.n,e[i]),jmax=root(o.n,e[j]);
    Z il=o.il,ih=o.ih==0?imax:o.ih,ol=o.ol,oh=o.oh==0?jmax:o.oh;
    if(il>ih||ih>imax||ol>oh||oh>jmax)throw std::runtime_error("window outside exact base bounds");
    Sieve sieve(e[k],e[i],si,so,o.plain);
    Z width=ih-il+1;
#ifndef BEAL_SCREEN
    std::vector<Z> powers;
    // Bound the cache by both entry count and estimated limb storage.
    if(width<=200000 && width*(64+boost::multiprecision::msb(o.n)/8)<=32*1024*1024) {
        auto n=width.convert_to<size_t>(); powers.reserve(n);
        for(size_t q=0;q<n;q++)powers.push_back(power(il+q,e[i]));
    }
#endif
    Z rectangle=(oh-ol+1)*width,visits=0,range=0,filtered=0,coprime=0,checks=0;
    std::vector<Bases> hits;
#ifdef BEAL_SCREEN
    auto stats=screened_pairs(o.n,il,ih,ol,oh,e[i],e[j],si,so,sieve,o.mode,o.required,visits,range,
        [&](const Z& a,const Z& b,const Z& w){
            ++filtered;
            if(!o.nonprimitive&&gcd(a,b)!=1)return;
            ++coprime;Z c=root(w,e[k]);++checks;
            if(power(c,e[k])!=w)return;
            Bases bases{};bases[i]=b;bases[j]=a;bases[k]=c;
            if(e[0]==e[1]&&bases[0]>bases[1])return;
            if(!o.nonprimitive&&gcd(gcd(bases[0],bases[1]),bases[2])!=1)throw std::runtime_error("nonprimitive hit");
            if(power(bases[0],e[0])+power(bases[1],e[1])!=power(bases[2],e[2]))throw std::runtime_error("invalid hit");
            hits.push_back(std::move(bases));
        });
#else
    int offset=mod(il,sieve.m);
    for(Z a=ol;a<=oh;++a) {
        Z op=power(a,e[j]);
        for(int r:sieve.allowed(op)) {
            for(Z b=il+norm(r-offset,sieve.m);b<=ih;b+=sieve.m) {
                ++visits;
                Z v=powers.empty()?power(b,e[i]):powers[(b-il).convert_to<size_t>()],w;
                if(si==1&&so==1) { w=v+op;if(w>o.n)continue; }
                else if(si==1) { if(v<=op)continue;w=v-op; }
                else {if(op<=v)continue;w=op-v;}
                ++range;if(!sieve.pass(w))continue;++filtered;
                if(!o.nonprimitive&&gcd(a,b)!=1)continue;
                ++coprime;Z c=root(w,e[k]);++checks;
                if(power(c,e[k])!=w)continue;
                Bases bases{};bases[i]=b;bases[j]=a;bases[k]=c;
                if(e[0]==e[1]&&bases[0]>bases[1])continue;
                if(!o.nonprimitive&&gcd(gcd(bases[0],bases[1]),bases[2])!=1)throw std::runtime_error("nonprimitive hit");
                if(power(bases[0],e[0])+power(bases[1],e[1])!=power(bases[2],e[2]))throw std::runtime_error("invalid hit");
                hits.push_back(std::move(bases));
            }
        }
    }
#endif
    double seconds=std::chrono::duration<double>(std::chrono::steady_clock::now()-t).count();
    std::cout<<"{\"arithmetic\":\"cpp_int\",\"signature\":["<<e[0]<<","<<e[1]<<","<<e[2]<<"],\"limit\":\""<<o.n
        <<"\",\"missing_index\":"<<k<<",\"inner_index\":"<<i<<",\"outer_index\":"<<j
        <<",\"inner_max\":"<<imax<<",\"outer_max\":"<<jmax<<",\"inner_start\":"<<il<<",\"inner_end\":"<<ih
        <<",\"outer_start\":"<<ol<<",\"outer_end\":"<<oh<<",\"wheel\":"<<sieve.m<<",\"extra_moduli\":[";
    for(size_t q=0;q<sieve.extra.size();q++)std::cout<<(q?",":"")<<sieve.extra[q].first;
    std::cout<<"],\"pair_space\":\""<<rectangle<<"\",\"wheel_visits\":\""<<visits<<"\",\"in_range\":\""<<range
        <<"\",\"sieve_survivors\":\""<<filtered<<"\",\"gcd_survivors\":\""<<coprime<<"\",\"root_checks\":\""<<checks
        <<"\",\"primitive_only\":"<<(o.nonprimitive?"false":"true")<<",\"seconds\":"<<seconds;
#ifdef BEAL_SCREEN
    std::cout<<",\"screen\":{\"mode\":\""<<o.mode<<"\",\"batches\":"<<stats.batches
        <<",\"gpu_batches\":"<<stats.gpu_batches<<",\"cpu_batches\":"<<stats.cpu_batches
        <<",\"fallback\":"<<(stats.fallback?"true":"false")<<"}";
#endif
    std::cout<<",\"hits\":[";
    for(size_t q=0;q<hits.size();q++){const auto& b=hits[q];std::cout<<(q?",":"")<<"["<<b[0]<<","<<b[1]<<","<<b[2]<<"]";}
    std::cout<<"]}"<<std::endl;
}
int main(int argc,char** argv) {
    try {
        Options o;
        for(int q=1;q<argc;q++) {
            std::string s=argv[q];auto arg=[&](){if(++q>=argc)throw std::runtime_error("missing argument");return std::string(argv[q]);};
            if(s=="--limit")o.n=parse(arg());
            else if(s=="--signature"){for(int& e:o.e){Z v=parse(arg());if(v<2||v>1021)throw std::runtime_error("exponent must be 2..1021");e=v.convert_to<int>();}}
            else if(s=="--ordered")o.ordered=true;
            else if(s=="--plain")o.plain=true;
#ifdef BEAL_SCREEN
            else if(s=="--gpu-mode")o.mode=arg();
            else if(s=="--require-metal")o.required=true;
#endif
            else if(s=="--allow-nonprimitive")o.nonprimitive=true;
            else if(s=="--inner-start"||s=="--inner-end"||s=="--outer-start"||s=="--outer-end") {
                Z v=parse(arg());if(v<1)throw std::runtime_error("window endpoints must be positive");o.window=true;
                if(s=="--inner-start")o.il=v;else if(s=="--inner-end")o.ih=v;else if(s=="--outer-start")o.ol=v;else o.oh=v;
            } else throw std::runtime_error("unknown argument: "+s);
        }
        if(o.n<1||(o.window&&!o.ordered))throw std::runtime_error("positive limit required; windows require --ordered");
        if(o.ordered)search(o,o.e);
        else {
            std::sort(o.e.begin(),o.e.end());std::vector<Sig> seen;
            for(int r=0;r<3;r++){
                Sig e{};int at=0;for(int q=0;q<3;q++)if(q!=r)e[at++]=o.e[q];e[2]=o.e[r];
                if(std::find(seen.begin(),seen.end(),e)==seen.end()){seen.push_back(e);search(o,e);}
            }
        }
        return 0;
    } catch(const std::exception& e){std::cerr<<e.what()<<'\n';return 2;}
}
