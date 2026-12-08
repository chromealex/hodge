import {readFileSync} from "node:fs";
import {certificate} from "./bsd.mjs";
function ck(x,m){if(!x)throw Error(m)}
const Z=(a=0n,b=0n)=>[BigInt(a),BigInt(b)];
const za=(x,y)=>[x[0]+y[0],x[1]+y[1]], zn=x=>[-x[0],-x[1]], zs=(x,y)=>za(x,zn(y)), zm=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]], zc=x=>[x[0],-x[1]], norm=x=>x[0]**2n+x[1]**2n, zero=x=>x[0]===0n&&x[1]===0n;
function round(a,b){ck(b>0n,"denominator");return a<0n?-round(-a,b):(2n*a+b)/(2n*b)}
function zdiv(x,y){const a=zm(x,zc(y)),b=norm(y);ck(b&&a.every(z=>z%b===0n),"nonexact Gaussian division");return a.map(z=>z/b)}
function gcd(x,y){while(!zero(y)){const n=norm(y),a=zm(x,zc(y)),q=a.map(v=>round(v,n));[x,y]=[y,zs(x,zm(q,y))]}return x}
function R(a,b=Z(1)){ck(!zero(b),"zero denominator");const g=gcd(a,b);return [zdiv(a,g),zdiv(b,g)]}
const Q=(a,b=1)=>R(Z(a),Z(b));
const ra=(x,y)=>R(za(zm(x[0],y[1]),zm(y[0],x[1])),zm(x[1],y[1])), rn=x=>[zn(x[0]),x[1]], rs=(x,y)=>ra(x,rn(y)), rm=(x,y)=>R(zm(x[0],y[0]),zm(x[1],y[1])), rd=(x,y)=>R(zm(x[0],y[1]),zm(x[1],y[0])), req=(x,y)=>zero(zs(zm(x[0],y[1]),zm(y[0],x[1]))), rpow=(x,k)=>{let r=Q(1);while(k--)r=rm(r,x);return r};
const valid=(P,n)=>!P||req(rpow(P[1],2),rs(rpow(P[0],3),rm(Q(n*n),P[0])));
function add(P,S,n){if(!P)return S;if(!S)return P;let [x,y]=P,[u,v]=S;if(req(x,u)&&req(y,rn(v)))return null;const t=req(x,u)?rd(rs(rm(Q(3),rpow(x,2)),Q(n*n)),rm(Q(2),y)):rd(rs(v,y),rs(u,x));const w=rs(rs(rpow(t,2),x),u);return [w,rs(rm(t,rs(x,w)),y)]}
function sm(k,P,n){let R=null;while(k){if(k%2)R=add(R,P,n);k=Math.floor(k/2);if(k)P=add(P,P,n)}return R}
const mod=(a,m)=>(a%m+m)%m;
function inv(a,m){let x=m,y=mod(a,m),s=0n,t=1n;while(y){const q=x/y;[x,y]=[y,x-q*y];[s,t]=[t,s-q*t]}ck(x===1n,"nonunit");return mod(s,m)}
function ev(z,i,m){return mod(z[0]+i*z[1],m)}
function unit(r,i,m){const a=ev(r[0],i,m),b=ev(r[1],i,m);return mod(a*inv(b,m),m)}
function hlog(P,n,k,i){
 const S=sm(k,P,n);ck(S&&valid(S,n),"point equation");const [x,y]=S,t=rd(rn(x),y);
 ck(unit(t,i,25n)%5n===0n,"not formal");
 // x=A/B with Gaussian gcd(A,B)=1, B is square up to Gaussian unit.
 const v=rd(rpow(t,2),R(x[1]));const u=unit(v,i,25n);
 ck(u%5n!==0n,"height quotient nonunit");
 const log=mod((u**4n-1n)*inv(4n,25n),25n);
 const h=mod(-log*inv(2n*BigInt(k*k),25n),25n);
 ck(h%5n===0n,"log divisibility");
 return {u:Number(u),h:Number(h),normDenBits:norm(x[1]).toString(2).length}
}
function run(certificate,prior,prev){
 const n=34,P=[Q(153,4),Q(867,8)],S=[Q(289,4),Q(4335,8)],iP=[rn(P[0]),rm(R(Z(0,1)),P[1])],negS=[S[0],rn(S[1])];
 const pts=[P,S,add(P,S,n),iP,add(iP,S,n),add(P,negS,n),add(iP,negS,n)];
 ck(pts.every(p=>valid(p,n)),"base equation");
 const rank=certificate(34,[["153","2","867"],["289","2","4335"]]);
 ck(rank.lower===2&&rank.upper===2,"previous rank");
 ck(prior.n===34&&prior.p===5&&prior.selmerCorank===2&&prior.jets[0].coefficients[2]===3,"previous Selmer input");
 ck(prev.n===34&&prev.selectedPrime===5&&prev.finiteSelectedPrimarySha===true&&prev.rankUpper===2&&prev.rankLower===2,"previous finite Sha input");
 ck(7n*7n%25n===24n&&18n*18n%25n===24n,"split roots");
 let pointCount=1;for(let x=0;x<5;x++)for(let y=0;y<5;y++)if(mod(BigInt(y*y-x*x*x+n*n*x),5n)===0n)pointCount++;
 ck(pointCount===8,"ordinary nonanomalous count");
 const runs=[];
 for(const k of [8,24]){
 const rows=pts.map(P=>({plus:hlog(P,n,k,7n),minus:hlog(P,n,k,18n)}));
 const plus=rows.map(r=>(r.plus.h+r.minus.h)%25),minus=rows.map(r=>Number(mod(BigInt(r.plus.h-r.minus.h),25n)));
 ck(plus.every(x=>x%5===0)&&minus.every(x=>x%5===0),"p-adic height divisibility");
 const pol=(a,b,c)=>Number(mod(BigInt(c-a-b)*13n,25n))/5;
 const H=[plus[0]/5,pol(plus[0],plus[1],plus[2]),plus[1]/5],j=pol(minus[3],minus[1],minus[4]);
 ck(plus[3]===plus[0]&&minus[0]===0&&minus[1]===0&&minus[3]===0,"CM symmetry");
 ck((plus[2]+plus[5]-2*plus[0]-2*plus[1])%25===0&&(minus[4]+minus[6]-2*minus[3]-2*minus[1])%25===0,"parallelogram controls");
 const det=Number(mod(BigInt(H[0]*H[2]-H[1]**2),5n));
 runs.push({k,rows,normalizedH:H,normalizedJ:j,det,form:[det,0,Number(mod(-BigInt(j*j),5n))]})
 }
 ck(JSON.stringify(runs[0].form)===JSON.stringify(runs[1].form)&&JSON.stringify(runs[0].normalizedH)===JSON.stringify(runs[1].normalizedH)&&runs[0].normalizedJ===runs[1].normalizedJ,"scaling consistency");
 const [A,B,C]=runs[1].form,dirs=[[1,0],...Array.from({length:5},(_,x)=>[x,1])].map(([x,y])=>({direction:[x,y],value:Number(mod(BigInt(A*x*x+B*x*y+C*y*y),5n))}));
 ck(dirs.every(x=>x.value),"anisotropy");
 return {n,p:5,points:["P","Q","P+Q","iP","iP+Q","P-Q","iP-Q"],pointCount,rank,priorSelmerCorank:prior.selmerCorank,priorFinitePrimarySha:prev.finiteSelectedPrimarySha,runs,projectiveForm:runs[1].form,discriminantMod5:Number(mod(BigInt(B*B-4*A*C),5n)),directions:dirs,absoluteKatzNormalizationComputed:false,actualAnnihilatorComputed:false,globalOriginNewCases:0,tests:"PASS"}
}


function badPlaceChecks(){
 const n=34,P=[Q(153,4),Q(867,8)],S=[Q(289,4),Q(4335,8)],iP=[rn(P[0]),rm(R(Z(0,1)),P[1])],negS=[S[0],rn(S[1])];
 const pts=[P,S,add(P,S,n),iP,add(iP,S,n),add(P,negS,n),add(iP,negS,n)];
 return [8,24].map(k=>({k,rows:pts.map(P=>{
  const [x,y]=sm(k,P,n);
  const at2=(x[1][0]+x[1][1])%2n===0n;
  ck(at2,"x has negative valuation at the prime above 2");
  const at17=[4n,13n].map(i=>{
   const a=ev(x[0],i,17n),b=ev(x[1],i,17n),c=ev(y[0],i,17n),d=ev(y[1],i,17n);
   ck(b!==0n&&d!==0n&&a!==0n,"nonsingular reduction at 17");
   const X=mod(a*inv(b,17n),17n),Y=mod(c*inv(d,17n),17n);
   ck(Y*Y%17n===X*X*X%17n,"reduced equation");
   return {X:Number(X),Y:Number(Y)};
  });
  return {formalAt2OnIntegralModel:at2,at17};
 })}));
}

const read=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
ck(JSON.stringify(run(certificate,read("./stage23.json").rows.find(r=>r.n===34),read("./stage26.json").rows.find(r=>r.n===34)))===JSON.stringify(read("./theory-stage20-results.json")),"replay mismatch");
console.log(JSON.stringify({replay:true,badPlaces:badPlaceChecks(),tests:"PASS"},null,2));
