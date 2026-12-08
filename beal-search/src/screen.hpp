#pragma once
#include <array>
#include <cstdint>
#include <memory>
#include <stdexcept>
#include <string>
#include <vector>
namespace screen {
constexpr uint32_t K=8, P=1000, LANES=256, BATCH=1024;
struct Config { uint32_t count=0, mod[K]{}, step[K]{}, inner[K*P]{}, good[K*P]{}; };
struct Tile { uint32_t count=0, base[K]{}, outer[K]{}; };
static_assert(sizeof(Config)==(1+2*K+2*K*P)*4 && sizeof(Tile)==(1+2*K)*4,"Metal ABI");
using Mask=std::vector<uint32_t>;
inline uint32_t pass(const Config& c,const Tile& t,uint32_t lane){
    if(lane>=t.count)return 0;
    for(uint32_t q=0;q<c.count;++q){
        uint32_t p=c.mod[q], i=q*P, b=(t.base[q]+lane*c.step[q])%p;
        if(!c.good[i+(c.inner[i+b]+t.outer[q])%p])return 0;
    }
    return 1;
}
inline Mask cpu_mask(const Config& c,const std::vector<Tile>& ts){
    Mask out(ts.size()*LANES);
    for(size_t t=0;t<ts.size();++t)for(uint32_t i=0;i<ts[t].count;++i)out[t*LANES+i]=pass(c,ts[t],i);
    return out;
}
struct Device { virtual ~Device()=default; virtual Mask run(const Config&,const std::vector<Tile>&)=0; };
#ifdef BEAL_METAL
std::unique_ptr<Device> metal_device();
#endif
struct Stats { uint64_t batches=0, gpu_batches=0, cpu_batches=0; bool fallback=false; };
struct Masker {
    Config config; std::string mode; bool required; std::unique_ptr<Device> dev; Stats stats;
    Masker(Config c,std::string m,bool req):config(c),mode(std::move(m)),required(req){
        if(mode!="cpu"&&mode!="audit"&&mode!="fast")throw std::runtime_error("invalid gpu mode");
        if(mode=="cpu"&&required)throw std::runtime_error("cannot require Metal in CPU mode");
        if(config.count>K)throw std::runtime_error("too many moduli");
        for(uint32_t q=0;q<config.count;++q)if(config.mod[q]<2||config.mod[q]>P||config.step[q]>=config.mod[q])throw std::runtime_error("invalid modulus contract");
        if(mode!="cpu"){
            try {
#ifdef BEAL_METAL
                dev=metal_device();
#else
                throw std::runtime_error("Metal not compiled in");
#endif
                if(!dev)throw std::runtime_error("Metal device unavailable");
            }catch(const std::exception&){if(required)throw;stats.fallback=true;}
        }
    }
    Mask run(const std::vector<Tile>& ts){
        if(ts.empty()||ts.size()>BATCH)throw std::runtime_error("invalid batch size");
        for(const auto& t:ts){if(!t.count||t.count>LANES)throw std::runtime_error("invalid lane count");
            for(uint32_t q=0;q<config.count;++q)if(t.base[q]>=config.mod[q]||t.outer[q]>=config.mod[q])throw std::runtime_error("invalid residue");}
        ++stats.batches;
        if(dev){
            Mask result;
            try {result=dev->run(config,ts);}
            catch(const std::exception&){if(required)throw;dev.reset();stats.fallback=true;}
            if(dev){
                // A malformed result or audit mismatch is fatal, not a fallback.
                if(result.size()!=ts.size()*LANES)throw std::runtime_error("Metal mask size mismatch");
                for(size_t t=0;t<ts.size();++t)for(uint32_t i=0;i<LANES;++i)
                    if(result[t*LANES+i]>1||(i>=ts[t].count&&result[t*LANES+i]))throw std::runtime_error("invalid Metal mask");
                if(mode=="audit"&&result!=cpu_mask(config,ts))throw std::runtime_error("Metal/CPU mask mismatch");
                ++stats.gpu_batches;return result;
            }
        }
        ++stats.cpu_batches;return cpu_mask(config,ts);
    }
};
}
