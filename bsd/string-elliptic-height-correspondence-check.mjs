// STRING-07: explicit rational projectors, integral-coordinate Betti correspondence checks.
function verify(){
 const ok=(v,s)=>{if(!v)throw Error(s)};let checks=0;
 const vec=n=>Array.from({length:8},(_,i)=>BigInt(i===n));
 const J=(v,j)=>{let r=Array(8).fill(0n);for(let i=0;i<8;i++)r[i^(1<<j)]+=((i>>j)&1?1n:-1n)*v[i];return r};
 const pop=n=>(n&1)+((n>>1)&1)+((n>>2)&1);
 // Ordered wedge product on E^3: three crossings between factors.
 const cup=(x,y)=>x.reduce((s,a,i)=>s+a*y[7^i]*(pop(i)%2?1n:-1n),0n);
 const plus=(x,y,s)=>x.map((a,i)=>a+s*y[i]);
 const P4=(w,s,t)=>{let v=plus(w,J(J(w,2),0),-BigInt(t));return plus(v,J(J(v,1),0),-BigInt(s))};
 const D=(free,b)=>{const [j,k]=[0,1,2].filter(i=>i!==free),r=vec((b<<free)|(1<<j)),s=vec((b<<free)|(1<<k));return plus(r,s,-1n).map(v=>free===1?-v:v)};
 const planes=[{s:1,t:-1,free:0},{s:-1,t:1,free:0},{s:-1,t:-1,free:1}];
 const maps=planes.map(({s,t,free})=>[0,1].map(b=>P4(D(free,b),s,t)));
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){ok(cup(maps[i][a],maps[j][b])===(i===j?BigInt(a===b?0:a===0?-16:16):0n),"cup product");checks++}
 for(let free=0;free<3;free++)for(let b=0;b<2;b++){
 const x=D(free,b);ok(cup(D(free,0),D(free,1))===-2n,"diagonal self-intersection");checks++;
 ok(P4(x,1,1).every(v=>v===0n),"attractor killed");checks++;
 const sum=planes.reduce((v,p)=>plus(v,P4(x,p.s,p.t),1n),Array(8).fill(0n));
 ok(sum.every((v,i)=>v===4n*x[i]),"projector partition");checks++;
 }
 for(let i=0;i<3;i++)for(let b=0;b<2;b++){const x=maps[i][b];ok(x.every(v=>v%2n===0n),"half-integral map");checks++;ok(x.some(v=>v===2n||v===-2n),"primitive twice map");checks++}
 for(let j=0;j<8;j++){
 const x=vec(j);let out=Array(8).fill(0n);
 for(const [a,b] of maps)out=plus(plus(out,a,cup(b,x)),b,-cup(a,x));
 // -16*f_i*f_i^t x = <4f_i(f),x>*(4f_i(e)) - <4f_i(e),x>*(4f_i(f)).
 const px=P4(x,1,1),want=x.map((v,i)=>16n*v-4n*px[i]);
 ok(out.every((v,i)=>v===want[i]),"complement projector identity");checks++;
 }
 return {status:"PASS_EXPLICIT_ELLIPTIC_CORRESPONDENCE_MODEL",checks,planes,mapsTimesFour:maps.map(m=>m.map(x=>x.map(String))),adjointComposition:"-identity for each plane, zero for distinct planes",scope:"exact Betti model only"};
}
console.log(JSON.stringify(verify(),null,2));
