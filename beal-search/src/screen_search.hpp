#pragma once
// Included after the big kernel's arithmetic and Sieve definitions.
#include "screen.hpp"
// Exact range clipping; tile generation is independent of the device implementation.
template<class Hit>
screen::Stats screened_pairs(const Z& n,const Z& il,const Z& ih,const Z& ol,const Z& oh,
    int ei,int ej,int si,int so,Sieve& sieve,const std::string& mode,bool required,Z& visits,Z& range,Hit&& hit){
    screen::Config cfg;cfg.count=uint32_t(sieve.extra.size());
    for(uint32_t q=0;q<cfg.count;++q){
        const auto& [p,ok]=sieve.extra[q];cfg.mod[q]=p;cfg.step[q]=sieve.m%p;
        for(int r=0;r<p;++r){cfg.inner[q*screen::P+r]=norm(si*mpow(r,ei,p),p);cfg.good[q*screen::P+r]=ok[r];}
    }
    screen::Masker masker(cfg,mode,required);
    struct Coord{Z a,b,op;};std::vector<Coord> coords;std::vector<screen::Tile> tiles;
    auto flush=[&](){
        if(tiles.empty())return;
        auto mask=masker.run(tiles);
        for(size_t t=0;t<tiles.size();++t)for(uint32_t i=0;i<tiles[t].count;++i)if(mask[t*screen::LANES+i]){
            const auto& c=coords[t];Z b=c.b+Z(i)*sieve.m,v=power(b,ei),w;
            if(si==1&&so==1)w=v+c.op;else if(si==1)w=v-c.op;else w=c.op-v;
            if(w<1||w>n||!sieve.pass(w))throw std::runtime_error("screen false positive / clipping mismatch");
            hit(c.a,b,w);
        }
        tiles.clear();coords.clear();
    };
    for(Z a=ol;a<=oh;++a){
        Z op=power(a,ej),lo=il,hi=ih;
        if(si==1&&so==1){Z bound=root(n-op,ei);if(bound<hi)hi=bound;}
        else if(si==1){Z bound=root(op,ei)+1;if(bound>lo)lo=bound;}
        else {Z bound=root(op-1,ei);if(bound<hi)hi=bound;}
        int offset=mod(il,sieve.m),clip=mod(lo,sieve.m);
        for(int r:sieve.allowed(op)){
            Z first=il+norm(r-offset,sieve.m);
            if(first<=ih)visits+=(ih-first)/sieve.m+1;
            if(lo>hi)continue;
            Z b=lo+norm(r-clip,sieve.m);
            if(b>hi)continue;
            range+=(hi-b)/sieve.m+1;
            while(b<=hi){
                Z left=(hi-b)/sieve.m+1;screen::Tile t;
                t.count=left>screen::LANES?screen::LANES:left.convert_to<uint32_t>();
                for(uint32_t q=0;q<cfg.count;++q){int p=cfg.mod[q];t.base[q]=mod(b,p);t.outer[q]=norm(so*mod(op,p),p);}
                tiles.push_back(t);coords.push_back({a,b,op});b+=Z(t.count)*sieve.m;
                if(tiles.size()==screen::BATCH)flush();
            }
        }
    }
    flush();return masker.stats;
}
