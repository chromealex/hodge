#import <Metal/Metal.h>
#import <Foundation/Foundation.h>
#include "screen.hpp"
#include <cstring>
#include <algorithm>
namespace screen {
static const char* source=R"MSL(
#include <metal_stdlib>
using namespace metal;
struct Config { uint count; uint mod[8]; uint step[8]; uint inner[8000]; uint good[8000]; };
struct Tile { uint count; uint base[8]; uint outer[8]; };
kernel void screen_residues(device const Config& c [[buffer(0)]],device const Tile* tiles [[buffer(1)]],device uint* out [[buffer(2)]],uint gid [[thread_position_in_grid]]) {
    uint lane=gid%256, t=gid/256;
    if(lane>=tiles[t].count){out[gid]=0;return;}
    for(uint q=0;q<c.count;++q){
        uint p=c.mod[q], i=q*1000, b=(tiles[t].base[q]+lane*c.step[q])%p;
        if(!c.good[i+(c.inner[i+b]+tiles[t].outer[q])%p]){out[gid]=0;return;}
    }
    out[gid]=1;
}
)MSL";
class Metal final:public Device {
    id<MTLDevice> device_; id<MTLCommandQueue> queue_; id<MTLComputePipelineState> pipe_;
    id<MTLBuffer> config_,tiles_,mask_;
public:
    Metal(){ @autoreleasepool {
        device_=MTLCreateSystemDefaultDevice();if(!device_)throw std::runtime_error("no Metal device");
        queue_=[device_ newCommandQueue]; NSError* err=nil;
        id<MTLLibrary> lib=[device_ newLibraryWithSource:[NSString stringWithUTF8String:source] options:nil error:&err];
        if(!lib)throw std::runtime_error("Metal shader compilation failed");
        id<MTLFunction> fn=[lib newFunctionWithName:@"screen_residues"];
        if(!fn)throw std::runtime_error("Metal function missing");
        pipe_=[device_ newComputePipelineStateWithFunction:fn error:&err];
        config_=[device_ newBufferWithLength:sizeof(Config) options:MTLResourceStorageModeShared];
        tiles_=[device_ newBufferWithLength:sizeof(Tile)*BATCH options:MTLResourceStorageModeShared];
        mask_=[device_ newBufferWithLength:sizeof(uint32_t)*BATCH*LANES options:MTLResourceStorageModeShared];
        if(!queue_||!pipe_||!config_||!tiles_||!mask_)throw std::runtime_error("Metal resource creation failed");
    }}
    Mask run(const Config& c,const std::vector<Tile>& ts) override { @autoreleasepool {
        const size_t n=ts.size()*LANES;
        std::memcpy([config_ contents],&c,sizeof(c));std::memcpy([tiles_ contents],ts.data(),ts.size()*sizeof(Tile));
        std::memset([mask_ contents],0xff,n*sizeof(uint32_t));
        id<MTLCommandBuffer> cb=[queue_ commandBuffer];if(!cb)throw std::runtime_error("no Metal command buffer");
        id<MTLComputeCommandEncoder> enc=[cb computeCommandEncoder];if(!enc)throw std::runtime_error("no Metal encoder");
        [enc setComputePipelineState:pipe_];[enc setBuffer:config_ offset:0 atIndex:0];[enc setBuffer:tiles_ offset:0 atIndex:1];[enc setBuffer:mask_ offset:0 atIndex:2];
        NSUInteger width=std::min<NSUInteger>(256,pipe_.maxTotalThreadsPerThreadgroup);
        if(!width)throw std::runtime_error("invalid Metal threadgroup size");
        [enc dispatchThreads:MTLSizeMake(n,1,1) threadsPerThreadgroup:MTLSizeMake(width,1,1)];
        [enc endEncoding];[cb commit];[cb waitUntilCompleted];
        if(cb.status!=MTLCommandBufferStatusCompleted)throw std::runtime_error("Metal command failed");
        const auto* p=static_cast<const uint32_t*>([mask_ contents]);return Mask(p,p+n);
    }}
};
std::unique_ptr<Device> metal_device(){return std::make_unique<Metal>();}
}
