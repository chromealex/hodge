// AR16 exact bounded BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
 function val(n,p){let h=0n;while(n%p===0n){n/=p;h++}return h}
 function factors(n){const out=[];for(let p=2n;p*p<=n;p++){if(n%p)continue;let h=0n;while(n%p===0n){n/=p;h++}out.push([p,h])}if(n>1n)out.push([n,1n]);return out}
 function order(t,n){t%=n;let v=t,k=1n;while(v!==1n){v=v*t%n;k++;assert(k<=n,"order bound")}return k}
 let triples=0,differenceLTE=0,sumLTE=0,evenSum=0,size=0,exponentFixtures=0,nontrivial=0,lattice=0,control=0;
 for(let x=2n;x<=42n;x++)for(let y=x+1n;y<=50n;y++){
 if(gcd(x,y)!==1n)continue;const z=x+y,even=[x,y,z].find(n=>n%2n===0n);if(even%4n!==0n)continue;triples++;
 const dx=order(y,x),dy=order(x,y),dz=order(x*x,z);
 for(let n=1n;n<=12n;n++){for(const [leg,other] of [[x,y],[y,x]])for(const [l,h] of factors(leg)){assert(val(z**n-other**n,l)===h+val(n,l),"difference LTE");differenceLTE++}
 if(n%2n){for(const [l,h] of factors(z)){assert(val(x**n+y**n,l)===h+val(n,l),"sum LTE");sumLTE++}}
 else{for(const [l,h] of factors(z)){assert(val(x**n+y**n,l)===(l===2n?1n:0n),"even sum");evenSum++}}
 if(n>=2n){assert(z<y*y&&z**(n-1n)>=2n*n,"size");size++}}
 const xp=[],yp=[],zp=new Map();for(let n=1n;n<=10n;n++){xp.push(x**n);yp.push(y**n);zp.set(z**n,n)}
 for(let i=0;i<xp.length;i++)for(let j=0;j<yp.length;j++){exponentFixtures++;const c=zp.get(xp[i]+yp[j]);if(c===undefined)continue;const a=BigInt(i+1),b=BigInt(j+1);if(a===1n&&b===1n&&c===1n)continue;nontrivial++;assert(a!==b&&a!==c&&b!==c&&c>=2n&&(a>c||b>c),"rigidity");assert((b-c)%dx===0n&&(a-c)%dy===0n&&(a-b)%dz===0n,"order conditions")}
 }
 // Count kernel of (u,v) -> dy*u-dx*v mod dz on a complete residue box.
 for(let dx=1n;dx<=14n;dx++)for(let dy=1n;dy<=14n;dy++)for(let dz=1n;dz<=14n;dz++){
 let count=0n;for(let u=0n;u<dz;u++)for(let v=0n;v<dz;v++)if((dy*u-dx*v)%dz===0n)count++;
 assert(count===dz*gcd(gcd(dx,dy),dz),"lattice index");lattice++}
 assert(2n+3n===5n&&2n**4n+3n**2n===5n**2n,"hypothesis control");control++;
 return {status:"PASS",triples,differenceLTE,sumLTE,evenSum,size,exponentFixtures,nontrivial,lattice,control};
}
console.log(JSON.stringify(verify(),null,2));
