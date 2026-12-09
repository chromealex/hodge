// Exact auxiliary places in the original degree-32 field, not a unit-index certificate.
function findPlaces(){
 const coeff=["100730577372769286495595150289748741790124258798147466506715267072","0","0","0","2086593255782495878014789937829877188339145893236959084544","0","0","0","2493423186961220721170764846670371823739053396721664","0","0","0","-836882422329638719459193274758875665047486464","0","0","0","97996066910912497106024728762971979776","0","0","0","-337097979109141938133392719872","0","0","0","389793743143812844544","0","0","0","40164914816","0","0","0","1"].map(BigInt);
 const prime=n=>{if(n%2===0)return n===2;for(let i=3;i*i<=n;i+=2)if(n%i===0)return false;return n>1};
 const mod=(a,m)=>(a%m+m)%m;
 const factors=n=>{let f=[];for(let p=2;p*p<=n;p++){if(n%p===0){f.push(p);while(n%p===0)n/=p;}}if(n>1)f.push(n);return f;};
 function pow(a,n,l){let b=1;a=mod(a,l);while(n){if(n%2)b=b*a%l;a=a*a%l;n=Math.floor(n/2)}return b;}
 let rows=[],checks=0;
 for(let l=1157;l<=100000;l+=1156){
  if(!prime(l))continue;
  const a=coeff.map(c=>Number((c%BigInt(l)+BigInt(l))%BigInt(l)));
  const trim=p=>{while(p.length&&p.at(-1)===0)p.pop();return p;};
  function rem(a,b){a=a.slice();const inv=pow(b.at(-1),l-2,l);while(a.length>=b.length){const c=a.at(-1)*inv%l,k=a.length-b.length;for(let i=0;i<b.length;i++)a[i+k]=mod(a[i+k]-c*b[i],l);trim(a);}return a;}
  let u=a.slice(),v=trim(a.slice(1).map((c,i)=>c*(i+1)%l));while(v.length){[u,v]=[v,rem(u,v)];}if(u.length!==1)continue;
  const roots=[];for(let x=0;x<l;x++){let y=0;for(let i=32;i>=0;i--)y=(y*x+a[i])%l;if(y===0)roots.push(x);}
  if(!roots.length)continue;
  const fac=factors(l-1);let g=2;while(fac.some(p=>pow(g,(l-1)/p,l)===1))g++;
  const h=pow(g,(l-1)/289,l);if(pow(h,289,l)!==1||pow(h,17,l)===1)throw Error("bad root");
  rows.push({l,g,rootCount:roots.length,roots});checks+=roots.length;
  if(rows.length===3)break;
 }
 return {checks,rows};
}
console.log(JSON.stringify(findPlaces(),null,2));
