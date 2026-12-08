// Fake device tests exercise host failure handling, not the actual Metal API.
#define BEAL_METAL
#include "../src/screen.hpp"
#include <cassert>
#include <iostream>
#include <random>
namespace screen {
int fault=0;
struct Fake final:Device {
    Mask run(const Config& c,const std::vector<Tile>& t)override{
        auto m=cpu_mask(c,t);
        if(fault==1)throw std::runtime_error("injected execution failure");
        if(fault==2)m[0]^=1; // valid-looking wrong answer must fail audit
        if(fault==3)m.back()=2;
        if(fault==4)m.pop_back();
        return m;
    }
};
std::unique_ptr<Device> metal_device(){if(fault==5)throw std::runtime_error("injected startup failure");return std::make_unique<Fake>();}
}
int main(){using namespace screen;
    Config c;c.count=1;c.mod[0]=997;c.step[0]=996;
    for(uint32_t r=0;r<997;++r){c.inner[r]=(r*r)%997;c.good[r]=r%3==0;}
    std::mt19937 rng(44);std::vector<Tile> ts(1024);
    for(auto& t:ts){t.count=1+rng()%LANES;t.base[0]=rng()%997;t.outer[0]=rng()%997;}
    auto expect=cpu_mask(c,ts);
    for(size_t t=0;t<ts.size();++t)for(uint32_t i=0;i<LANES;++i){auto b=(ts[t].base[0]+i*996)%997;assert(expect[t*LANES+i]==(i<ts[t].count&&((b*b%997+ts[t].outer[0])%997)%3==0));}
    Masker m(c,"audit",true);assert(m.run(ts)==expect&&m.stats.gpu_batches==1);
    auto throws=[&](int f,std::string mode,bool strict){fault=f;try{Masker a(c,mode,strict);a.run(ts);}catch(const std::runtime_error&){return true;}return false;};
    assert(throws(2,"audit",false));assert(throws(3,"fast",false));assert(throws(4,"fast",false));assert(throws(1,"audit",true));assert(throws(5,"audit",true));
    fault=1;Masker fallback(c,"fast",false);assert(fallback.run(ts)==expect&&fallback.stats.fallback&&fallback.stats.cpu_batches==1);assert(fallback.run(ts)==expect&&fallback.stats.cpu_batches==2);
    fault=5;Masker start(c,"audit",false);assert(start.run(ts)==expect&&start.stats.fallback);
    fault=0;Masker empty(Config{},"cpu",false);Tile t;t.count=1;auto e=empty.run({t});assert(e[0]==1&&e[1]==0);
    std::cout<<"screen contract: PASS (fake device, not Metal)\n";
}
