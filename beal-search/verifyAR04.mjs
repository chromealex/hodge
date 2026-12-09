function verifyAR04(){
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return Math.abs(a)};
 const v2=n=>{let v=0;while(n%2===0){n/=2;v++}return v};
 const transform=(x,y,n)=>{const a=y-x,b=(n-1)*x+y,g=gcd(a,b);return {a:a/g,b:b/g,c:(a+b)/g,g}};
 const powerDepth=n=>{if(n===1)return Infinity;let h=0;for(let p=2;p*p<=n;p++){let k=0;while(n%p===0){n/=p;k++}if(k)h=gcd(h,k)}return n>1?gcd(h,1):h};
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 let maps=0,local=0,localPass=0,descending=0,families=0,nonunitEligible=0,depthChecks=0,threeDual=0;let witness=null;
 for(let y=2;y<=120;y++)for(let x=1;x<y;x++){
  if(gcd(x,y)!==1)continue;
  const z=x+y, E=[x,y,z].find(t=>t%2===0), gap=y-x;
  for(let n=2;n<=80;n++){
   const t=transform(x,y,n),g=gcd(gap,n),d=gap/g,m=n/g;
   assert(t.g===g&&t.a===d&&t.b===m*x+d&&t.c===m*x+2*d,'normal form');
   assert(gcd(d,m)===1&&gcd(t.a,t.b)===1&&gcd(t.a,t.c)===1&&gcd(t.b,t.c)===1,'primitivity');
   const u=transform(t.a,t.b,n);
   assert(u.a===x&&u.b===y&&u.c===z&&u.g===m,'involution');
   assert(t.c-z===(m-2)*x+(2-g)*d,'height delta');
   if(t.c<z){descending++;assert(m<=Math.floor((z-2*d-1)/x),'bound');}
   if(n===3&&E%4===0){assert(v2([t.a,t.b,t.c].find(t=>t%2===0))===1,'fixed dual');threeDual++}
   if(E%8===0){
    local++;const outputEven=[t.a,t.b,t.c].find(t=>t%2===0);
    const predicted=d%2===1&&x%2===1&&(m%2===1?(m*x+d)%8===0:(m*x+2*d)%8===0);
    assert(predicted===(outputEven%8===0),'dyadic equivalence');
    if(predicted){localPass++; if(d>1&&powerDepth(d)>=3&&t.c<z){nonunitEligible++;if(!witness&&x>1&&powerDepth(x)>=3)witness={x,y,z,n,g,m,d,out:[t.a,t.b,t.c],depth:[t.a,t.b,t.c].map(powerDepth)}}}
    if(m===1&&g>=2){const pred2=x%2===1&&(y%2===0?g%8===1:g%2===0&&(g*x-x+y)%16===0);assert(predicted===pred2,'m=1 congruence');}
   }
   maps++;
  }
  for(let g=1;g<=gap;g++)if(gap%g===0){const d=gap/g;let M=Math.floor((z-2*d-1)/x);for(let m=1;m<=M;m++){if(g*m<2||gcd(d,m)!==1)continue;const t=transform(x,y,g*m);assert(t.g===g&&t.c<z,'enumeration');families++;}}
  for(const T of [x,y,z]){
   const M=T===x?y+z:T===y?x+z:y-x;
   assert(gcd(T,M)===(T%2===0?2:1),'mixed gcd');
   if(T%2===1){assert(powerDepth(T*M)===gcdDepth(powerDepth(T),powerDepth(M)),'odd depth');depthChecks++}
   else if(v2(T)>=2){assert(v2(M)===1,'even mixed valuation');assert(gcdDepth(powerDepth(T*M),powerDepth(T))===1,'even depth disjoint');depthChecks++}
  }
 }
 function gcdDepth(a,b){return a===Infinity?b:b===Infinity?a:gcd(a,b)}
 return {status:"PASS",maps,descending,local,localPass,families,nonunitEligible,depthChecks,threeDual,witness};
}
console.log(JSON.stringify(verifyAR04(),null,2));
