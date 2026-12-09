// AR11 exact bounded regression; no actual Beal solutions asserted.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function mu(n){let out=1;for(let p=2;p*p<=n;p++){if(n%p)continue;n/=p;out=-out;if(n%p===0)return 0;while(n%p===0)n/=p}if(n>1)out=-out;return out}
 const vals=(lo,hi,a,M)=>{const v=[];for(let i=lo;i<=hi;i++)if((i-a)%M===0)v.push(i);return v};
 function counts(loA,hiA,loB,hiB,a,b,M){const A=vals(loA,hiA,a,M),B=vals(loB,hiB,b,M);let direct=0,formula=0;for(const x of A)for(const y of B)if(gcd(x,y)===1)direct++;for(let d=1;d<=Math.min(hiA,hiB);d++){if(gcd(d,M)!==1)continue;const m=mu(d);if(!m)continue;formula+=m*A.filter(x=>x%d===0).length*B.filter(y=>y%d===0).length}assert(direct===formula,"Möbius count");return direct}
 function modpow(a,n,m){let x=1n;a%=m;while(n){if(n&1n)x=x*a%m;a=a*a%m;n>>=1n}return x}
 let boxes=0,pairs=0,defects=0,local=0,freshRoots=0,ratioBoxes=0,ratioPairs=0;
 for(const M of [2,3,4,5,6,9,10,12,15,18,30])for(let a=0;a<M;a++)for(let b=0;b<M;b++){if(gcd(gcd(a,b),M)!==1)continue;for(const [loA,hiA,loB,hiB] of [[1,41,1,73],[7,53,11,101],[19,80,5,39]]){pairs+=counts(loA,hiA,loB,hiB,a,b,M);boxes++}}
 for(const [p,s] of [[3,5],[4,17],[5,3],[6,13],[7,3],[8,257],[9,19],[10,41],[11,3],[12,17]]){
 const P=BigInt(p),S=BigInt(s);if(p%s===0)continue;let u=null;for(let i=1n;i<S;i++)if(modpow(i,P,S)===S-1n){u=i;break}if(u===null)continue;let good=0,bad=0;
 for(let j=0n;j<S;j++){const v=u+j*S;if((v**P+1n)%(S*S)===0n)bad++;else{good++;if(good===1){for(let i=0n;i<4n;i++)for(let h=0n;h<4n;h++){const A=v+i*S*S,B=1n+h*S*S;for(const q of [3n,4n,5n,8n]){const Z=A**P+B**q;assert(Z%S===0n&&Z%(S*S)!==0n,"external defect");defects++}}}}}assert(bad===1&&good===s-1,"simple lift");freshRoots++
 }
 // Explicit local-neighborhood fixtures: A=2 mod 18, B=1 mod 18,
 // p=5,q=7,r=11; Z odd (Hensel at 2) and v3(Z)=1.
 for(let i=0;i<30;i++)for(let j=0;j<30;j++){const A=2+18*i,B=1+18*j;if(gcd(A,B)!==1)continue;const Z=BigInt(A)**5n+BigInt(B)**7n;assert(Z%2n===1n&&Z%3n===0n&&Z%9n!==0n,"local+defect");local++}
 // Exact balanced-window controls with p=q=3; square box gives
 // 1/4 < X/Z < 3/4, Z <= H=16*n^3 when A,B in [n, floor(6*n/5)].
 // Same external certificate: p=3, s=5, choose A=4 mod25, B=1 mod25
 // and A even, B odd, so M=50, A=4 mod50, B=1 mod50.
 for(const n of [100,250,500,1000,2500,5000]){const hi=Math.floor(6*n/5),H=16n*BigInt(n)**3n;let k=0;for(const A of vals(n,hi,4,50))for(const B of vals(n,hi,1,50)){if(gcd(A,B)!==1)continue;const X=BigInt(A)**3n,Y=BigInt(B)**3n,Z=X+Y;assert(Z<=H&&4n*X>Z&&4n*X<3n*Z,"ratio/height");assert(Z%2n===1n&&Z%5n===0n&&Z%25n!==0n,"local defect ratio");k++}assert(k===counts(n,hi,n,hi,4,1,50),"ratio count");ratioBoxes++;ratioPairs+=k}
 assert(ratioPairs>0,"positive ratio fixtures");
 return {status:"PASS",boxes,pairs,freshRoots,defects,local,ratioBoxes,ratioPairs};
}
console.log(JSON.stringify(verify(),null,2));
