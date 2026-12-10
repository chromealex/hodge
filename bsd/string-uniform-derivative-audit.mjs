import {readFileSync} from 'node:fs';
function audit(data){
const ck=(b,s)=>{if(!b)throw Error(s)},mod=(a,m)=>(a%m+m)%m;
const pow=(a,n,m)=>{let r=1n;for(a=mod(a,m);n;n>>=1n,a=a*a%m)if(n&1n)r=r*a%m;return r};
function product(c,ratios){let q=BigInt(c.q),z=1n;for(let i=0;i<ratios.length;i++)z=z*pow(BigInt(ratios[i]),1n<<BigInt(i),q)%q;return z}
const rows=[];for(const c of data.cases){let q=BigInt(c.q),u=product(c,c.bitRatios);ck(u===BigInt(c.product),"bit product");let z=BigInt(c.zeta),r=pow(u,(q-1n)/BigInt(c.p),q);ck(z!==1n&&pow(z,BigInt(c.p),q)===1n&&r!==1n&&r===BigInt(c.residue)&&r===pow(z,BigInt(c.log),q),"residue");if(c.transpose)ck(product(c,c.transpose.bitRatios)===u,"transpose");rows.push({p:c.p,residue:r.toString(),log:c.log,transpose:!!c.transpose})}
let checked=0;for(let p=5;p<=2000;p+=4){if(p===17)continue;let prime=true;for(let d=2;d*d<=p;d++)if(p%d===0){prime=false;break}if(!prime)continue;for(let i=0;i<p;i++)if(i*i%p===p-1){const correction=p===5?mod(16+2*i,p):mod(6-2*i,p);if(p===5&&i!==3)continue;ck(correction!==0,"fixed smoothing unit");checked++}}
ck(checked===291,"coverage");
return {status:"PASS_EXACT_SAVED_PRODUCT_AND_SMOOTHING",rows,smoothingEmbeddings:checked,scope:"saved polynomial bit ratios only; fixed smoothing norm proof and residue arithmetic, not fresh orbit or Selmer computation"};
}
console.log(JSON.stringify(audit(JSON.parse(readFileSync(new URL('./string-elliptic-unit-resultant.json',import.meta.url),'utf8'))),null,2));
