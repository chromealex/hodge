// AR06 exact bounded integer regression. Run with Node.js.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function factors(n){let out=[];for(let p=2;p*p<=n;p+=(p===2?1:2)){let a=0;while(n%p===0){n/=p;a++}if(a)out.push([p,a])}if(n>1)out.push([n,1]);return out}
 function powmod(a,n,m){let x=1n,b=BigInt(a)%BigInt(m),z=BigInt(m);for(let e=BigInt(n);e;e>>=1n){if(e&1n)x=x*b%z;b=b*b%z}return Number(x)}
 function prime(n){return n>1&&factors(n).length===1&&factors(n)[0][1]===1}
 function solve(d,k){let lo=2n,hi=BigInt(d);while(lo<=hi){const b=(lo+hi)>>1n, f=(b+1n)**BigInt(k)-b**BigInt(k);if(f===BigInt(d))return Number(b);if(f<BigInt(d))lo=b+1n;else hi=b-1n}return null}
 let budget=0,single=0,local=0,localPass=0,wieferich=0,exactInversion=0,positiveE=0,primePowerDepth3=0;
 for(let v=2;v<=20;v++)for(let u=1;u<v;u++){if(gcd(u,v)!==1||(v-u)%2===0)continue;for(let k=1;k<=8;k++){const d=v**k-u**k,f=factors(d),om=factors(k).reduce((a,[p,e])=>a+e,0);assert(f.length>=factors(v-u).length+om,'support budget');budget++;
 if(k>1&&f.length===1){const [p,e]=f[0];assert(v-u===1&&prime(k)&&(p-1)%k===0,'single support');single++;if(e>=3)primePowerDepth3++}
 }}
 for(const p of [3,5,7,11,13,17,19,23,29,31])for(let h=1;h<=3;h++){const mod=p**h,phi=(p-1)*p**(h-1);for(let k=2;k<=12;k++){let found=false;for(let u=1;u<mod;u++)if(u%p!==0&&powmod(u,k,mod)===2){found=true;break}assert(found===(powmod(2,phi/gcd(phi,k),mod)===1),'unit root criterion');local++;if(found)localPass++;if(found&&k%p===0&&h>=2){assert(powmod(2,p-1,p*p)===1,'Wieferich necessity');wieferich++}}}
 for(const k of [3,5,7,11])for(let u=2;u<=25;u++){const d=(u+1)**k-u**k;assert(solve(d,k)===u,'exact inversion');assert(solve(d+1,k)===null,'gap');exactInversion+=2;const E=2*u**k-(u+1)**k;if(E>0){assert(gcd(E,d)===1,'coprimality');positiveE++}}
 return {status:"PASS",budget,single,primePowerDepth3,local,localPass,wieferich,exactInversion,positiveE};
}
console.log(JSON.stringify(verify(),null,2));
