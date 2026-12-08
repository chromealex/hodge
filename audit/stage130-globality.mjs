// Stage 130: finite field checks of necessary local conditions for the stage-128 resultant.
// A squarefree reduction excludes local vanishing, not ordinary complex Hodge rationality.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const out=[];
for(const [p,den] of [[5,3],[11,2]]){
 const mod=x=>((x%p)+p)%p;
 const q=x=>[mod(x),0],zero=[0,0],one=[1,0],z=[0,1];
 const add=(a,b)=>[mod(a[0]+b[0]),mod(a[1]+b[1])];
 const neg=a=>[mod(-a[0]),mod(-a[1])];
 const mul=(a,b)=>[mod(a[0]*b[0]-a[1]*b[1]),mod(a[0]*b[1]+a[1]*b[0]+a[1]*b[1])];
 const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
 const pow=(a,n)=>{let r=one;while(n){if(n%2)r=mul(r,a);a=mul(a,a);n=Math.floor(n/2)}return r};
 const inv=a=>{ck(!eq(a,zero),"zero inverse");const r=pow(a,p*p-2);ck(eq(mul(a,r),one),"field inverse");return r};
 ck([...Array(p).keys()].every(i=>mod(i*i-i+1)!==0),"inert sixth roots");
 const trim=a=>{let b=a.slice();while(b.length&&eq(b.at(-1),zero))b.pop();return b};
 const rem=(a,b)=>{a=trim(a);b=trim(b);ck(b.length,"zero divisor");while(a.length>=b.length){const d=a.length-b.length,h=mul(a.at(-1),inv(b.at(-1)));for(let i=0;i<b.length;i++)a[d+i]=add(a[d+i],neg(mul(h,b[i])));a=trim(a)}return a};
 const gcd=(a,b)=>{a=trim(a);b=trim(b);while(b.length)[a,b]=[b,rem(a,b)];return a.length?a.map(v=>mul(v,inv(a.at(-1)))):[]};
 const scale=[mul(q(27),inv(q(4))),q(-162),q(1152),q(-2304),q(512)];
 const coeff=c=>scale.map((k,j)=>mul(k,c.reduce((s,v,i)=>add(s,mul(q(v),pow(z,i*(j+1)))),zero)));
 const deriv=a=>a.slice(1).map((v,j)=>mul(v,q(j+1)));
 ck(scale.every(v=>!eq(v,zero)),"unit Fourier factors");
 const examples=[];
 for(const c of [[1,0,0,0,0],[1,1,0,0,0],[1,2,3,4,0],[1,0,1,0,1]]){
  const b=coeff(c),support=b.map((v,j)=>!eq(v,zero)?j:-1).filter(j=>j>=0);
  const a=support[0],d=support.at(-1)-a,poly=b.slice(a,a+d+1),g=gcd(poly,deriv(poly));
  examples.push({c,coefficients:b,support,gcdDegree:g.length-1,reductionSquarefree:g.length===1});
 }
 ck(examples[0].support.length===5&&examples[0].reductionSquarefree,"full support squarefree witness");
 ck(examples[3].support.join()==="2","Fermat support witness");
 for(let j=0;j<=4;j++)for(let k=j+1;k<=4;k++)ck(mod(k-j)!==0,"two term minor");
 const rows=[];
 for(let a=0;a<2;a++){const m=2-a;ck(mod(2*m)!==0,"distinct support");const v=mod(-2*m);const ratio=mul(mul(q(m),q(m)),inv(mul(q(v),q(v))));ck(eq(ratio,inv(q(4))),"three term ratio");rows.push({support:[a,2,4-a],necessaryRatio:"1/4 mod p",ratioResidue:ratio[0]});}
 ck(3*(p-1)-10>0,"Taylor tail");
 out.push({p,den,examples,threeTermNecessaryRatios:rows});
}
return {status:"PASS",out};
}
console.log(JSON.stringify(audit(),null,2));
