// Finite sanity checks for theory-constructive-genus-two-uniform-gluing-obstruction.md.
// The symbolic proof, not this finite range, establishes the general result.
const mats=Array.from({length:4096},(_,i)=>[i&7,(i>>3)&7,(i>>6)&7,(i>>9)&7]);
const mm=(a,b,n)=>[(a[0]*b[0]+a[1]*b[2])%n,(a[0]*b[1]+a[1]*b[3])%n,(a[2]*b[0]+a[3]*b[2])%n,(a[2]*b[1]+a[3]*b[3])%n];
const eq=(a,b)=>a.every((x,i)=>x===b[i]),dt=(a,n)=>((a[0]*a[3]-a[1]*a[2])%n+n)%n;
const I=[0,7,1,0],F=[7,6,2,7],unit=[1,0,0,1];
const Cs=mats.filter(c=>eq(c.map(x=>x%2),unit)&&eq(mm(c,c,8),unit)&&dt(c,8)===7&&eq(mm(c,I,8),mm(I,c,8).map(x=>(8-x)%8)));
let centralizers=[];
for(const C of Cs){let cnt=0;for(const A of mats){if(dt(A,8)%2!==1||!eq(mm(A,F,8),mm(F,A,8))||!eq(mm(A,C,8),mm(C,A,8)))continue;cnt++;if(dt(A,4)!==1)throw Error("bad det");}centralizers.push(cnt);}
let cases=0, graphChecks=0;
for(let m=1;m<=201;m+=2)for(let c=0;c<m;c++){if((c*c+1)%m!==0)continue;let norm=null;for(let x=1;x*x<=m;x+=2)for(let y=-Math.floor(Math.sqrt(m));y*y<=m&&y<=Math.sqrt(m);y++){if(y%2===0&&x*x+y*y===m&&(y+c*x)%m===0){norm=[x,y];break;}}
if(!norm)throw Error("norm "+[m,c]);let [x,y]=norm;cases++;
for(let k of [2,4])for(let a=0;a<k**4;a++){let A=[a%k,Math.floor(a/k)%k,Math.floor(a/k**2)%k,Math.floor(a/k**3)%k];if(dt(A,k)!==k-1)continue;let mod=z=>(z%k+k)%k,B=A.map((z,i)=>mod(x*unit[i]-y*z)),D=A.map((z,i)=>mod(y*unit[i]+x*z));if(dt(B,k)%2!==1||dt(D,k)%2!==1||mod(dt(B,k)+dt(D,k))!==0)throw Error("graph");graphChecks++;}}
if(Cs.length!==8||centralizers.some(n=>n!==32)||cases!==65||graphChecks!==3510)throw Error("unexpected coverage");
console.log(JSON.stringify({status:"PASS",conjugationModels:Cs.length,matricesPerModel:mats.length,centralizers,normCases:cases,graphChecks},null,2));
