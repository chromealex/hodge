function auditF65Expansion(){
 const ck=(v,m)=>{if(!v)throw Error(m)};
 const L=7n,D=6,K=8,mod=(a,m)=>(a%m+m)%m;
 function B(x,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(x-i+1)/BigInt(i);return a}
 function pow(a,n,M){a=mod(a,M);let b=1n;while(n){if(n%2n)b=b*a%M;a=a*a%M;n/=2n}return b}
 let checks=0,normalizedChecks=0;
 for(let k of [1,3,7])for(let [t,u,w] of [[1n,1n,1n],[1n,4n,4n],[1n,5n,5n],[2n,0n,3n]]){
  let Q=L**BigInt(k),z=1n+Q**2n*t,w1=1n+Q*u,w2=1n+Q*w;
  for(let x=0;x<=16;x+=2)for(let y=0;y<=K;y++)for(let h=0;h+y<=K;h++)for(let b=0;b<=2;b++)for(let c=0;c+b<=2;c++){
   let g=D-b-c,div=Q**BigInt(g),M=div*L;
   let raw=y<b||h<c?0n:mod(pow(z,BigInt(x),M)*pow(w1,BigInt(y-b),M)*pow(w2,BigInt(h-c),M)*B(y,b)*B(h,c),M);
   let low=0n,high=0n,lead=0n;
   for(let s=0;2*s<=g;s++)for(let e=0;e+2*s<=g;e++)for(let f=0;f+e+2*s<=g;f++){
    let coef=B(x,s)*B(y,b+e)*B(h,c+f)*B(b+e,b)*B(c+f,c)*t**BigInt(s)*u**BigInt(e)*w**BigInt(f);
    let weight=2*s+e+f,term=coef*Q**BigInt(weight);
    if(weight<g)low+=term;else {high+=term;lead+=coef}
   }
   let res=mod(raw-low,M);ck(res===mod(high,M)&&res%div===0n,"corrected expansion");checks++;
   ck(res/div===mod(lead,L),"leading coefficient");normalizedChecks++;
  }
 }
 return {status:"PASS",checks,normalizedChecks,scope:"corrected row scaling by w1^(-beta1)*w2^(-beta2); finite binomial expansion on nonnegative shifted x; local units"};
}
console.log(JSON.stringify(auditF65Expansion(),null,2));
