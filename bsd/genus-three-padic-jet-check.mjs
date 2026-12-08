// Exact level-32 Manin symbols, twist sums, and ordinary mod-13 jet.
// The Neron normalization uses the fixed exact datum L(E_1,1)/Omega_1=1/8.
const p=13,mod=(a,m=p)=>(a%m+m)%m;
function inv(a,m=p){for(let i=1;i<m;i++)if(mod(a*i,m)===1)return i;throw Error("inverse");}
const reps=[...Array.from({length:32},(_,c)=>[c,1]),...Array.from({length:16},(_,i)=>[1,2*i])];
const idx=(c,d)=>{c=mod(c,32);d=mod(d,32);return d%2?mod(c*inv(d,32),32):32+mod(d*inv(c,32),32)/2;};
const vec=()=>Array(48).fill(0);
function cf(a,b){if(b===0)return vec();if(b<0){a=-a;b=-b;}let prev=[1,0],older=[0,1],v=vec();while(b){let k=Math.floor(a/b),cur=[k*prev[0]+older[0],k*prev[1]+older[1]];let det=prev[0]*cur[1]-cur[0]*prev[1];if(Math.abs(det)!==1)throw Error("cf");v[idx(prev[1],cur[1]*det)]++;[older,prev]=[prev,cur];[a,b]=[b,a-k*b];}return v;}
let A=[];for(let [c,d] of reps){let v=vec();v[idx(c,d)]++;v[idx(d,-c)]++;A.push(v);v=vec();v[idx(c,d)]++;v[idx(d,-c-d)]++;v[idx(-c-d,c)]++;A.push(v);v=vec();v[idx(c,d)]++;v[idx(-c,d)]--;A.push(v);}
for(let [a,b] of [[0,1],...Array.from({length:32},(_,c)=>[1,c]),...Array.from({length:16},(_,i)=>[-1,2*i])]){
 if(!b)continue;let v=cf(3*a,b);for(let j=0;j<3;j++){let w=cf(a+j*b,3*b);v=v.map((x,i)=>x+w[i]);}A.push(v);}
const homogeneous=A.slice(),normal=vec();normal[idx(0,1)]=1;A=[...A.map(v=>[...v,0]),[...normal,1]];
let rank=0,piv=[];for(let j=0;j<48;j++){let i=rank;while(i<A.length&&!mod(A[i][j]))i++;if(i===A.length)continue;[A[i],A[rank]]=[A[rank],A[i]];let u=inv(mod(A[rank][j]));A[rank]=A[rank].map(x=>mod(x*u));for(let k=0;k<A.length;k++)if(k!==rank){let f=mod(A[k][j]);A[k]=A[k].map((x,t)=>mod(x-f*A[rank][t]));}piv.push(j);rank++;}
if(A.some(row=>row.slice(0,48).every(x=>!mod(x))&&mod(row[48]))||rank!==48)throw Error("linear system "+rank);let M=vec();for(let i=0;i<rank;i++)M[piv[i]]=A[i][48]>6?A[i][48]-13:A[i][48];
const expect=[1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,-1,-2,-1,0,0,0,1,2,1,2,1,0,0,0,-1,-2];
const dot=v=>v.reduce((s,x,i)=>s+x*M[i],0);
if(M.join(",")!==expect.join(",")||homogeneous.length!==191||homogeneous.some(v=>dot(v)!==0)||dot(normal)!==1)throw Error("exact symbol");
function F(a,b){if(b===0)return 0;if(b<0){a=-a;b=-b;}let prev=[1,0],older=[0,1],v=0;while(b){let k=Math.floor(a/b),cur=[k*prev[0]+older[0],k*prev[1]+older[1]],det=prev[0]*cur[1]-cur[0]*prev[1];if(Math.abs(det)!==1)throw Error("cf");v+=M[idx(prev[1],cur[1]*det)];[older,prev]=[prev,cur];[a,b]=[b,a-k*b];}return v;}
function jac(a,b){if(b%2===0)throw Error("odd");a=mod(a,b);let s=1;while(a){while(a%2===0){a/=2;if(b%8===3||b%8===5)s=-s;}[a,b]=[b,a];if(a%4===3&&b%4===3)s=-s;a%=b;}return b===1?s:0;}
const chars=[];for(let j=1;j<840;j++)if(j%2&&jac(840,j))chars.push([j,jac(840,j)]);
function twist(a,b){let sum=0;for(let [j,ch] of chars)sum+=ch*F(840*a+j*b,840*b);return mod(sum);}
let ap=0;for(let x=0;x<p;x++)ap-=jac(x*(x*x-210*210),p);
if(ap!==-6||chars.length!==192||twist(0,1)!==0)throw Error("control");
const ai=inv(mod(ap)),pow=(a,n,m)=>{let r=1;while(n){if(n%2)r=mod(r*a,m);a=mod(a*a,m);n=Math.floor(n/2);}return r;};
let vals=[];
for(let level of [2,3]){let q=13**level,C=[0,0,0];for(let a=1;a<q;a++)if(a%13){let k=mod((pow(a,12,169)-1)/13*inv(12));let u=mod(pow(ai,level,p)*twist(a,q)-pow(ai,level+1,p)*twist(a,q/13));for(let i=0;i<3;i++)C[i]=mod(C[i]+u*(i===0?1:i===1?k:k*(k-1)/2));}
let normalized=C.map(x=>mod(x*inv(16)));if(C.join(",")!=="0,0,8"||normalized.join(",")!=="0,0,7")throw Error("jet");
vals.push({level,unnormalized:C,neron:normalized});}
const ps=[3n,5n,7n,8447n,169691n,1604179n,1943561n,5151919n,5491301n,9468639366181n];
const D=2n*ps.reduce((s,p)=>s*p,1n),ray=arr=>2n*arr.reduce((s,p)=>s*(p-1n)*(p-(p%4n===1n?1n:-1n)),1n);
const h=ray(ps),hs=ray(ps.slice(0,3)),phi=4n*ps.reduce((s,p)=>s*(p-1n),1n);
if(D!==251398945898609190730856497212413935039366774001970n||D%13n!==7n||hs!==12288n||h%13n!==10n||jac(Number(D%13n),13)!==-1||h!==17610387276413777842909653824663880777524132447719701334367870515703980219454380156177612800000000000n)throw Error("excluded set");
console.log(JSON.stringify({status:"PASS",rank,exactHomogeneousRelations:homogeneous.length,ap13:ap,unitRootMod13:mod(ap),small:vals,smallRayClassOrder:String(hs),largeRayClassOrder:String(h),largeRayClassOrderMod13:String(h%13n),largeDirectTwistTermsPerSymbol:String(phi),largeCoefficientComputed:false},null,2));
