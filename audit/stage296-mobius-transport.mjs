// Stages 295–296: exact Mobius transformed Taylor arithmetic.
function audit(){
const Z=()=>Array.from({length:5},()=>Array(5).fill(0n));
const I=Z();for(let i=0;i<5;i++)I[i][i]=1n;
const M0=Z(),M1=Z();for(let i=0;i<4;i++){M0[i][i]=-BigInt(i+1);M0[i][i+1]=1n;M1[i][i]=BigInt(i+1);M1[i][i+1]=-1n}
M0[4]=[1n,-31n,90n,-65n,10n];M1[4][4]=5n;
const add=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]));
const scale=(a,k)=>a.map(r=>r.map(v=>v*k));
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,i)=>s+v*b[i][j],0n)));
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const content=A=>A.flat().reduce(gcd,0n);
function vp(a){if(!a)return Infinity;let n=0;while(a%2n===0n){a/=2n;n++}return n}
let checks=0;const ck=(b,m)=>{if(!b)throw Error(m);checks++};
const a=27n,b=125n,k=b-a,R=add(M0,M1),A=add(scale(R,b),scale(M1,-k));
const maxOrder=60,N=[I],facts=[1n];let prev=Z(),cur=I;
for(let n=0;n<maxOrder;n++){
 const next=add(mul(add(A,scale(I,-6n*(k-a)*BigInt(n))),cur),scale(mul(add(scale(M1,k),scale(I,6n*k*BigInt(n-1))),prev),6n*a*BigInt(n)));
 prev=cur;cur=next;N.push(cur);facts.push(facts[n]*BigInt(n+1));
 ck(vp(cur[4][0])===0,'original odd witness');
}
function choose(n,k){let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
const x=34937n,y=35937n,out=[];
for(const [l,m] of [[1n,4n],[71n,196n]]){
 const L=6n*k*l/m;ck(L*m===6n*k*l&&vp(L)===0,'odd scaled Mobius coefficient');
 const rawNum=-x*m,rawDen=y*m-l*x,g=gcd(rawNum,rawDen);
 const vnum=rawNum/g,vden=rawDen/g;
 ck(vp(vnum)===2&&vp(vden)===0,'endpoint valuation');
 let P=I,oldDen=1n,diagnostics=[];
 for(let n=1;n<=maxOrder;n++){
  let K=Z();
  for(let j=1;j<=n;j++){
   const h=choose(n-1,j-1)*L**BigInt(n-j)*(facts[n]/facts[j]);
   if(j<n)ck(vp(h)>=1,'strict binomial cancellation');
   K=add(K,scale(N[j],h));
  }
  ck(K.every((row,i)=>row.every((v,j)=>(v-R[i][j])%2n===0n)),'transformed numerator parity');
  const den=((6n*k/4n)*vden)**BigInt(n)*facts[n];
  const term=scale(K,(vnum/4n)**BigInt(n));
  ck(vp(den/gcd(den,content(term)))===vp(facts[n]),'exact term denominator');
  ck(den%oldDen===0n,'nested clearing');
  P=add(scale(P,den/oldDen),term);oldDen=den;
  const e=vp(den/gcd(den,content(P)));
  if(n%2===0)ck(e===vp(facts[n]),'exact even partial denominator');
  if(n%2===1&&n>=3)ck(e<=vp(facts[n])-1,'odd cancellation');
  if([10,20,40,60].includes(n))diagnostics.push({order:n,binaryExponent:e});
 }
 const rNum=x*(m-l),rDen=y*m-l*x;
 ck(rNum<rDen&&2n*rNum>rDen,'complex convergence and obstruction');
 ck((m-l)*98n>=l*98n+27n*m,'zero singularity nearest or equal');
 out.push({lambda:l+'/'+m,endpoint:vnum+'/'+vden,complexRatio:rNum+'/'+rDen,ratio:Number(rNum)/Number(rDen),diagnostics});
}
ck((196n-71n)*98n===71n*98n+27n*196n,'balanced singularities');
return {status:'PASS',checks,maxOrder,results:out};
}
console.log(JSON.stringify(audit(),null,2));
