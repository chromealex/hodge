import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync('/tmp/ar108-sieve-data.json','utf8')),m=x=>((x%11)+11)%11;
const data=d.byBeta[0].filter(r=>r.s===0),assert=(b,msg)=>{if(!b)throw Error(msg)};
function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return Math.imul((x+(x>>>4))&0x0f0f0f0f,0x01010101)>>>24}
let maxima=[],checks=0;
for(let slope=0;slope<11;slope++){
 const rows=data.filter(r=>r.n===m(slope*r.k)),nw=Math.ceil(rows.length/32);let A=[],B=[];
 for(let a=0;a<11;a++)for(let b=0;b<11;b++)for(let c=0;c<11;c++){
   let x=new Uint32Array(nw),y=new Uint32Array(nw);
   for(let h=0;h<rows.length;h++){const r=rows[h],v=m(a*r.k+b*r.u[0]+c*r.u[1]);if(v===r.y[0])x[h>>>5]|=1<<(h&31);if(v===r.y[1])y[h>>>5]|=1<<(h&31)}A.push(x);B.push(y);
 }
 let mx=0;for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++){let v=0;for(let h=0;h<nw;h++)v+=pop(A[i][h]&B[j][h]);mx=Math.max(mx,v);checks++}maxima.push(mx);
}
assert(maxima.join(',')==='24,22,21,22,22,23,24,23,21,22,25','AR107 mismatch');assert(data.length===7656,'row count');
console.log(JSON.stringify({status:'PASS',knownRows:data.length,checks,maxima}));
