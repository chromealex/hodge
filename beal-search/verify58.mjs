import {readFileSync} from 'node:fs';
function audit58(inputs){
const mod3=x=>(x%3+3)%3;
function reduce(rows,n){
 let a=rows.map(r=>r.map(mod3)),h=0,piv=[];
 for(let j=0;j<n&&h<a.length;j++){
  let i=h;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;
  [a[i],a[h]]=[a[h],a[i]];let u=a[h][j];a[h]=a[h].map(x=>mod3(x*u));
  for(let k=0;k<a.length;k++)if(k!==h){let v=a[k][j];if(v)a[k]=a[k].map((x,t)=>mod3(x-v*a[h][t]));}
  piv.push(j);h++;
 }
 for(let k=h;k<a.length;k++)if(a[k][n])throw Error("inconsistent");
 return {rank:h,rows:a.slice(0,h),piv};
}
function run(a1){
 const n=a1?6:4, width=a1?4:2;
 const c=x=>[BigInt(x),...Array(width-1).fill(0n)],one=c(1);
 const pi=a1?[0n,0n,1n,0n]:[0n,1n],ii=a1?[0n,1n,0n,0n]:null;
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),scale=(a,k)=>a.map(x=>x*BigInt(k));
 const cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
 const mul=(a,b)=>{
  if(!a1)return [a[0]*b[0]-3n*a[1]*b[1],a[0]*b[1]+a[1]*b[0]-3n*a[1]*b[1]];
  let x=cm(a.slice(0,2),b.slice(0,2)),y=cm(a.slice(2),b.slice(2)),z=cm(a.slice(0,2),b.slice(2)),t=cm(a.slice(2),b.slice(0,2));
  return [x[0]+3n*y[0],x[1]+3n*y[1],z[0]+t[0],z[1]+t[1]];
 };
 const pow=(a,k)=>{let r=one;while(k){if(k%2)r=mul(r,a);k=Math.floor(k/2);if(k)a=mul(a,a);}return r};
 const v3=x=>{if(!x)return Infinity;let t=0;while(x%3n===0n){t++;x/=3n;}return t};
 const val=a=>Math.min(...a.map((x,j)=>2*v3(x)+(a1?Math.floor(j/2):j)));
 const divpi=a=>{
  if(val(a)<1)throw Error("nonintegral division");
  if(a1){if(a[0]%3n||a[1]%3n)throw Error("division");return [a[2],a[3],a[0]/3n,a[1]/3n];}
  if(a[0]%3n)throw Error("division");return [a[1]-a[0],-a[0]/3n];
 };
 const key=a=>a.map(x=>String((x%9n+9n)%9n)).join(",");
 const gens=a1?[add(one,pi),add(one,mul(ii,pi)),add(one,pow(pi,2)),add(one,mul(ii,pow(pi,2))),add(one,mul(ii,pow(pi,3)))]:[add(one,pi),add(one,pow(pi,2)),add(one,pow(pi,3))];
 const cube=pow(gens[0],3);
 let lookup=new Map();
 for(let code=0;code<3**gens.length;code++){
  let t=code,v=[],x=one;for(let g of gens){let e=t%3;t=Math.floor(t/3);v.push(e);x=mul(x,pow(g,e));}
  for(let z=0;z<(a1?3:2);z++){
   const k=key(a1?mul(x,pow(cube,z)):scale(x,z?-1:1));
   if(lookup.has(k))throw Error("duplicate table");lookup.set(k,v);
  }
 }
 if(lookup.size!==(a1?729:54))throw Error("table");
 function char(a){let k=val(a);if(!Number.isFinite(k))throw Error("zero");for(let j=0;j<k;j++)a=divpi(a);let v=lookup.get(key(a1?pow(a,8):a));if(!v)throw Error("missing char");return [k%3,...v.map(x=>a1?2*x%3:x)];}
 for(const k of lookup.keys())if(char(pow(k.split(",").map(BigInt),3)).some(x=>x!==0))throw Error("cube control");
 const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);const q=pairs.length;
 const wedge=(a,b)=>pairs.map(([i,j])=>mod3(a[i]*b[j]-a[j]*b[i]));
 const unit=(j)=>Array.from({length:n},(_,i)=>i===j?1:0);
 let rows=[],witnesses=[];
 const push=(r,rhs,label)=>{let old=reduce(rows,q).rank,rr=[...r,rhs];let next=reduce([...rows,rr],q);if(next.rank>old){rows.push(rr);witnesses.push(label);}return next.rank;};
 const rootVal=a1?2:1;
 // q=(omega-1); q/pi has residue -i in the degree-four field.
 // (q/pi)^3=i; hence h=1 for 1+i*pi^3 and Tr_F9/F3(h)=2.
 push(wedge(unit(0),unit(n-1)),rootVal,{kind:"unramifiedFrobenius",value:rootVal});
 for(let i=1;i<n-1;i++)push(wedge(unit(i),unit(n-1)),0,{kind:"unitUnramified",i});
 let tested=0;
 const limit=a1?9**4:9**2;
 for(let code=0;code<limit;code++){
  let t=code,a=Array.from({length:width},()=>{let x=t%9;t=Math.floor(t/9);return BigInt(x);});
  for(let k=0;k<=3;k++){
   let x=mul(a,pow(pi,k)),y=sub(one,x);
   if(!Number.isFinite(val(x))||!Number.isFinite(val(y)))continue;
   const X=char(x),Y=char(y);tested++;
   push(wedge(X,Y),0,{kind:"Steinberg",x:x.map(String),X,Y});
   if(reduce(rows,q).rank===q)break;
  }
  if(reduce(rows,q).rank===q)break;
 }
 let rr=reduce(rows,q);
 if(rr.rank!==q)throw Error("underdetermined "+rr.rank+"/"+q);
 let H=Array.from({length:n},()=>Array(n).fill(0));
 for(let k=0;k<q;k++){let [i,j]=pairs[k],h=rr.rows[k][q];H[i][j]=h;H[j][i]=mod3(-h);}
 let checks=0;
 for(let code=0;code<limit;code++){
  let t=code,a=Array.from({length:width},()=>{let x=t%9;t=Math.floor(t/9);return BigInt(x);});
  for(let k=0;k<=3;k++){
   let x=mul(a,pow(pi,k)),y=sub(one,x);
   if(!Number.isFinite(val(x))||!Number.isFinite(val(y)))continue;
   const X=char(x),Y=char(y);if(mod3(X.reduce((s,x,i)=>s+x*Y.reduce((t,y,j)=>t+y*H[i][j],0),0)))throw Error("Steinberg replay");checks++;
  }
 }
 if(reduce(H.map(r=>[...r,0]),n).rank!==n)throw Error("degenerate");
 return {field:a1?"Q3(sqrt(3),i)":"Q3(omega)",dimension:n,unknowns:q,rank:rr.rank,tableSize:lookup.size,cubeControls:lookup.size,discoveryChecks:tested,replayChecks:checks,H,witnesses};
}
const fields=[run(false),run(true)],H=fields[0].H,J=fields[1].H;
const opposite=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>i<4&&j<4?H[i][j]:i>=4&&j>=4?mod3(-H[i-4][j-4]):0));
const models=[["864a1",inputs["local33-summary.json"].places[0].rows,J],["864b1",inputs["local28-independent.json"].rref,opposite],["864c1",inputs["local35-summary.json"].triadic[0].rows,opposite]];
let gramChecks=0;
for(const [name,W,P] of models){
 if(reduce(W.map(r=>[...r,0]),P.length).rank!==P.length/2)throw Error("image rank");
 for(const x of W)for(const y of W){
  let b=mod3(x.reduce((s,t,i)=>s+t*y.reduce((u,v,j)=>u+P[i][j]*v,0),0));if(b)throw Error("nonisotropic "+name);gramChecks++;
 }
}
return {status:"PASS",fields,firstBlockModels:models.map(([model,W,P])=>({model,dimension:P.length,localImageDimension:W.length,isotropic:true,selectedFactorMatrix:P})),totalSteinbergChecks:fields.reduce((s,x)=>s+x.replayChecks,0),totalCubeControls:fields.reduce((s,x)=>s+x.cubeControls,0),gramChecks,degreeSixBlocksComputed:false,newClassRankComputed:false,newGlobalObstructionRank:false};
}
const inputs=Object.fromEntries(["local33-summary.json","local28-independent.json","local35-summary.json"].map(p=>[p,JSON.parse(readFileSync(new URL('./results/'+p,import.meta.url),'utf8'))]));
process.stdout.write(JSON.stringify(audit58(inputs),null,2)+'\n');
