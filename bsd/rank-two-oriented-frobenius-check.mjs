// Oriented CM endomorphism test with exact denominator certificates and independent finite-field counts.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const inv=(a,p)=>{let b=p,u=1,v=0;a=mod(a,p);while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1,"inverse");return mod(u,p)};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 const sqrt=n=>{let s=Math.floor(Math.sqrt(n));ok(s*s<=n&&(s+1)**2>n,"integer sqrt");return s};
 function factors(n){let out=[];for(let p=2;p*p<=n;p++)if(n%p===0){out.push(p);while(n%p===0)n/=p}if(n>1)out.push(n);return out}
 const fixtures=[[210,[[5,2],[6,1]]],[138,[[24,1],[25,2]]],[154,[[9,2],[18,7]]],[2530,[[23,22],[32,23]]]];
 const primes=Array.from({length:1008},(_,i)=>i+2).filter(n=>{for(let p=2;p*p<=n;p++)if(n%p===0)return false;return true});
 const rows=[];
 for(const [D,params] of fixtures){
  const pts=params.map(([m,n])=>{let V=m*n*(m*m-n*n),s=sqrt(V/D);ok(D*s*s===V&&gcd(m,n)===1,"triangle");let a=(m*m+n*n)**2,b=4*s*s,g=gcd(a,b);return {m,n,s,doubleDen:b/g,denFactors:factors(b/g)}});
  let both=gcd(pts[0].doubleDen,pts[1].doubleDen);
  let predicted=factors(both).filter(p=>p%4===1&&D%p!==0);
  let good=0,split=0,firstResolved=0,resolved=0,ambiguous=[];
  for(const p of primes){
   if(D%p===0)continue;good++;
   const A=mod(-D*D,p);
   function on(P){return P===null||mod(P[1]**2-P[0]**3-A*P[0],p)===0}
   const neg=P=>P===null?null:[P[0],mod(-P[1],p)];
   const eq=(P,Q)=>P===null||Q===null?P===Q:P[0]===Q[0]&&P[1]===Q[1];
   function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[z,w]=Q;if(x===z&&mod(y+w,p)===0)return null;let m=x===z?mod((3*x*x+A)*inv(2*y,p),p):mod((w-y)*inv(z-x,p),p);let X=mod(m*m-x-z,p);return [X,mod(m*(x-X)-y,p)]}
   function mul(P,n){if(n<0){P=neg(P);n=-n}let R=null;while(n){if(n%2)R=add(R,P);n=Math.floor(n/2);if(n)P=add(P,P)}return R}
   const gens=pts.map(({m,n,s})=>n%p===0?null:[mod(D*m*inv(n,p),p),mod(D*D*s*inv(n*n,p),p)]);
   ok(gens.every(on),"point reduction");
   gens.forEach((P,j)=>ok((mul(P,2)===null)===(pts[j].doubleDen%p===0),"exact double denominator"));
   let residues=new Int32Array(p);for(let y=0;y<p;y++)residues[y*y%p]++;
   let actual=1;for(let x=0;x<p;x++)actual+=residues[mod(x*x*x+A*x,p)];
   if(p%4===3){ok(actual===p+1,"inert trace");continue}split++;
   let a=0,b=0;for(let x=1;x*x<p;x+=2){let y=sqrt(p-x*x);if(y*y+x*x===p&&y%2===0){a=x;b=y;break}}
   ok(a>0&&b>0,"norm representation");
   const i=Array.from({length:p},(_,x)=>x).find(x=>(x*x+1)%p===0);ok(i!==undefined,"CM root");
   if(mod(a+b*i,p)!==0)b=-b;
   ok(mod(a+b*i,p)===0,"inseparable orientation");
   const imag=P=>P===null?null:[mod(-P[0],p),mod(i*P[1],p)];
   const signs=gens.map(P=>{let R=add(mul(P,a),mul(imag(P),b));ok(on(R),"CM evaluation");let plus=eq(R,P),minus=eq(R,neg(P));ok(plus||minus,"Frobenius candidates");ok((plus&&minus)===(mul(P,2)===null),"exact ambiguity");return plus&&minus?0:plus?1:-1});
   if(signs[0])firstResolved++;
   let sign=signs.find(s=>s!==0);
   if(sign){resolved++;ok(signs.every(s=>!s||s===sign),"consistent signs");ok(p+1-2*a*sign===actual,"independent trace count")}
   else {ambiguous.push(p);ok(predicted.includes(p),"predicted exception")}
  }
  ok(predicted.filter(p=>p<=1009).every(p=>ambiguous.includes(p)),"all predicted exceptions");
  rows.push({D,points:pts,commonDoubleDen:both,predictedAllGoodSplitExceptions:predicted,good,split,firstResolved,resolved,ambiguous})
 }
 return {status:"PASS",maxPrime:1009,rows};
}
console.log(JSON.stringify(verify(),null,2));
