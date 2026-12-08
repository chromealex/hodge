import {readFileSync} from 'node:fs';
function auditF23(prior,levels=[641,751,881,971]){
const mod=(a,p)=>(a%p+p)%p;
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function egcd(a,b){if(!b)return [a,1,0];let [g,x,y]=egcd(b,a%b);return [g,y,x-Math.trunc(a/b)*y];}
const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
function pow(a,n,p){let r=1;for(;n;n=Math.floor(n/2),a=mod(a*a,p))if(n%2)r=mod(r*a,p);return r;}
function trace(l){let s=0;for(let x=0;x<l;x++){let v=mod(x*(x+1)*(x+32),l);s+=v===0?0:pow(v,(l-1)/2,l)===1?1:-1;}return -s;}
function build(L){
 const N=2*L,cs=3*(L+1),inv=Array(L).fill(0);for(let i=1;i<L;i++)inv[i]=pow(i,L-2,L);
 function id(c,d){let c2=mod(c,2),d2=mod(d,2),cl=mod(c,L),dl=mod(d,L);if(!c2&&!d2||!cl&&!dl)throw Error("nonprimitive");return (c2?d2:2)*(L+1)+(cl?mod(dl*inv[cl],L):L);}
 function crt(a,b){return b+L*mod(a-b,2);}
 let reps=[];
 for(let i=0;i<3;i++)for(let j=0;j<=L;j++){
  let c=crt(i===2?0:1,j===L?0:1),d=crt(i===2?1:i,j===L?1:j);
  if(!c)d=1;else while(gcd(c,d)!==1)d+=N;
  let [g,a,t]=egcd(d,c);if(g!==1||id(c,d)!==reps.length||a*d+t*c!==1)throw Error("lift");
  reps.push([a,-t,c,d]);
 }
 const sgn=[],pos=[],orient=[];
 for(let i=0;i<cs;i++){let [a,b,c,d]=reps[i],j=id(d,-c);if(j===i){pos[i]=0;sgn[i]=0;continue;}if(j>i){pos[i]=orient.length;sgn[i]=1;pos[j]=orient.length;sgn[j]=-1;orient.push(i);}}
 const n=orient.length;
 function row(entries){let out=new Int16Array(n);for(const [i,v] of entries)out[pos[i]]+=sgn[i]*v;return out;}
 let rel=reps.map(([a,b,c,d],i)=>row([[i,1],[id(c+d,-c),1],[id(d,-c-d),1]]));
 function path(a,c,sign,acc){
  if(!c)return;
  if(c<0){a=-a;c=-c;}
  let g=gcd(a,c);a/=g;c/=g;
  let pn=1,qn=0,pp=0,qq=1;
  while(c){let k=Math.floor(a/c),r=a-k*c;
   let p=k*pn+pp,q=k*qn+qq,det=p*qn-pn*q;
   if(Math.abs(det)!==1)throw Error("continued fraction");
   let j=id(q,det===1?qn:-qn);acc[pos[j]]+=sign*sgn[j];
   [pp,qq,pn,qn,a,c]=[pn,qn,p,q,c,r];
  }
 }
 function direct(l,g){let [a,b,c,d]=g,r=new Int16Array(n);path(l*a,c,1,r);path(l*b,d,-1,r);for(let j=0;j<l;j++){path(a+j*c,l*c,1,r);path(b+j*d,l*d,-1,r);}return r;}
 function merel(l){let list=[[1,0,0,l]];for(let r=-Math.floor(l/2);r<=Math.floor(l/2);r++){let x=l,y=-r,u=0,v=1,a=-l,b=r;list.push([x,y,u,v]);while(b){let z=a/b,q=Math.sign(z)*Math.floor(Math.abs(z)+0.5),c=a-b*q;[a,b]=[-b,c];[x,y,u,v]=[y,q*y-x,v,q*v-u];if(x*v-y*u!==l)throw Error("det");list.push([x,y,u,v]);}}return list;}
 function fast(l,g){let [a,b,c,d]=g;return row(merel(l).map(([x,y,u,v])=>[id(c*x+d*u,c*y+d*v),1]));}
 return {n,rel,reps,orient,direct,fast,cs};
}
function sys(n,p){
 let rows=Array(n).fill(null),rank=0;
 function reduce(input,insert){let a=Int16Array.from(input,x=>mod(x,p));for(let j=0;j<n;j++){let v=a[j];if(!v)continue;let r=rows[j];if(r){for(let h=0;h<r.length;h+=2){let k=r[h];a[k]=mod(a[k]-v*r[h+1],p);}}else if(insert){let u=pow(v,p-2,p);for(let k=j;k<n;k++)a[k]=mod(a[k]*u,p);let sparse=[];for(let k=j;k<n;k++)if(a[k])sparse.push(k,a[k]);rows[j]=sparse;rank++;return true;}}
 return insert?false:a;}
 return {add:a=>reduce(a,true),zero:a=>!reduce(a,false).some(Boolean),rank:()=>rank};
}
const candidates=prior.cases.find(x=>x.p===31).allowed.map(x=>x.l);
const ells=[3,5,7,11,13,17,19];
const results=[];
for(const L of levels){
 if(!candidates.includes(L)||!prime(L)||L<=101)throw Error("unverified level");
 const B=build(L),expected=(L+3-(L%4===1?2:0))/2,all=[]; // relative rank 2g+3, including elliptic points
 const H=ells.map(l=>B.orient.map(i=>B.direct(l,B.reps[i])));
 const F=ells.map(l=>B.orient.map(i=>B.fast(l,B.reps[i])));
 let cross=0;
 for(let p=5;p<=101;p++)if(prime(p)&&p!==31){
  const S=sys(B.n,p);for(const r of B.rel)S.add(r);
  if(B.n-S.rank()!==expected)throw Error("dimension "+p+" "+(B.n-S.rank()));
  // Cross-check all test operators mod 5 and T3 for every characteristic.
  for(let k=0;k<(p===5?ells.length:1);k++)for(let i=0;i<B.n;i++){const diff=H[k][i].map((x,j)=>x-F[k][i][j]);if(!S.zero(diff))throw Error("Hecke mismatch "+ells[k]+" "+i+" "+p);cross++;}
  let steps=[];
  for(let k=0;k<ells.length;k++){
   let l=ells[k];if(l===p)continue;
   const t=trace(l);
   if([l+1,-l-1].some(v=>mod(v-t,31)===0)||4*Math.sqrt(l)>=31)throw Error("trace not fixed");
   for(let i=0;i<B.n;i++){let r=H[k][i].slice();r[i]-=t;S.add(r);}
   steps.push({l,t,remaining:B.n-S.rank()});
   if(S.rank()===B.n)break;
  }
  all.push({p,excluded:S.rank()===B.n,steps});
 }
 results.push({prime:L,level:2*L,cosets:B.cs,orientedGenerators:B.n,relativeDimension:expected,cross,all,notExcluded:all.filter(x=>!x.excluded).map(x=>x.p)});
}
return {status:"PASS",levels:results,totalCrossChecks:results.reduce((a,x)=>a+x.cross,0),totalSystems:results.reduce((a,x)=>a+x.all.length,0)};
}
const prior=JSON.parse(readFileSync(new URL('./results/fermatF21.json',import.meta.url),'utf8'));
console.log(JSON.stringify(auditF23(prior,process.argv.length>2?process.argv.slice(2).map(Number):undefined),null,2));
