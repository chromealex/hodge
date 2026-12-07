import {gcd} from "./triangle.mjs";
import {positiveClasses,span,contact,setup,reconstruct} from "./covering-wide.mjs";

function mod(a,m){return ((a%m)+m)%m}

function masks(n,ds,order,P,H){
 const {d,f,q,u}=setup(n,ds,order,P),W=Math.ceil((2*H+1)/32),out=[];
 for(const m of [64,9,25,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61]){
   const prime=m===64?2:m===9?3:m===25?5:m;
   const M=BigInt(m),A=u[0].map(x=>Number((x%M+M)%M)),T=u[2].map(x=>Number((x%M+M)%M));
   const sq=new Uint8Array(m),r=new Uint8Array(m*m),words=new Uint32Array(m*W);
   for(let z=0;z<m;z++)sq[mod(f*z*z,m)]=1;
   let count=0;
   for(let i=0;i<m;i++)for(let j=0;j<m;j++){
     if(i%prime===0&&j%prime===0)continue;
     const a=(A[0]*i*i+A[1]*i*j+A[2]*j*j)%m,t=(T[0]*i*i+T[1]*i*j+T[2]*j*j)%m;
     const good=sq[mod(d*a*a+q*t*t,m)];
     r[i*m+j]=good;count+=good;
   }
   for(let i=0;i<m;i++){
     const patt=new Uint32Array(m);
     for(let j=0;j<m;j++){
       let v=0;
       for(let bit=0;bit<32;bit++)if(r[i*m+(j+bit)%m])v|=1<<bit;
       patt[j]=v>>>0;
     }
     let j=mod(-H,m);
     for(let w=0;w<W;w++){words[i*W+w]=patt[j];j=(j+32)%m}
   }
   out.push({m,prime,words,W,density:count/(m*m)});
 }
 return out.sort((a,b)=>a.density-b.density||a.m-b.m)
}

function bitSearch(n,ds,order,P,H){
 const ts=masks(n,ds,order,P,H),W=ts[0].W;
 let tested=0;
 for(let a=0;a<=H;a++){
   const off=ts.map(t=>(a%t.m)*W);
   for(let w=0;w<W;w++){
     let v=ts[0].words[off[0]+w]&ts[1].words[off[1]+w];
     for(let i=2;i<ts.length&&v;i++)v&=ts[i].words[off[i]+w];
     while(v){
       const bit=31-Math.clz32(v&-v),b=32*w+bit-H;
       v&=v-1;
       if(b>H||(!a&&Math.abs(b)!==1)||gcd(a,Math.abs(b))!==1)continue;
       tested++;
       const point=reconstruct(n,ds,order,P,a,b);
       if(point)return {parameters:[a,b],point,tested};
     }
   }
 }
 return {tested};
}

function run(s20,s24,H=512,B=256){
 const prior=new Map(s20.rows.map(r=>[r.n,r]));
 const targets=s24.batches.flatMap(b=>b.rows).filter(r=>r.selected&&r.rankLower<2);
 const rows=[];
 let attempts=0,missing=0,tested=0;
 for(const r of targets){
   const old=prior.get(r.n),n=r.n,points=old.points.slice(),hits=[];
   if(old.rank!==r.rankLower)throw Error("rank mismatch");
   let space=span(n,points),rank=old.rank;
   const cs=positiveClasses(n).sort((a,b)=>Math.max(...a)-Math.max(...b)||a[0]-b[0]||a[1]-b[1]);
   for(const ds of cs){
     if(rank===2)break;
     if(space.has(ds.slice(0,2).join(",")))continue;
     const off=[0,-n,n],orders=[[0,1,2],[0,2,1],[1,2,0]];
     for(const order of orders){
       const P=contact(off[order[0]]-off[order[1]],ds[order[0]],ds[order[1]],B);
       if(!P){missing++;continue}
       attempts++;
       const h=bitSearch(n,ds,order,P,H);tested+=h.tested;
       if(!h.point)continue;
       points.push(h.point);space=span(n,points);
       if(Math.log2(space.size)-1!==rank+1)throw Error("rank jump");
       rank++;
       hits.push({ds,order,contact:P,parameters:h.parameters,point:h.point});break;
     }
   }
   rows.push({n,previousRank:old.rank,rank,points,hits});
 }
 return {summary:{targets:targets.length,height:H,contactBound:B,attempts,missingContacts:missing,exactQuarticTests:tested,newRankTwo:rows.filter(r=>r.rank===2).length,additionalPoints:rows.reduce((a,r)=>a+r.hits.length,0),rankOneOnly:rows.filter(r=>r.rank===1).length,noPointYet:rows.filter(r=>r.rank===0).length},rows};
}

export {masks,bitSearch,run};
