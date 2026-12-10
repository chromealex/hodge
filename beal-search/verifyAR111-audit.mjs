import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync('/tmp/ar110-sieve-data.json','utf8'));
const m=x=>((x%11)+11)%11;
const iv=[0,1,6,4,3,9,2,8,7,5,10];
const forms=Array.from({length:14641},(_,f)=>[Math.floor(f/1331),Math.floor(f/121)%11,Math.floor(f/11)%11,f%11]);
function audit(beta,dd,ee){
 const rows=d.byBeta[beta].filter(r=>r.n===m(dd*r.k+ee*r.s));
 let zero=0,impossible=0;const pieces=Array.from({length:122},()=>[]);
 for(const r of rows){const [s,k,u,v]=[r.s,r.k,...r.u.slice(0,2)];if(!(s||k||u||v)){if(r.y.every(x=>x===0))zero++;else impossible++;continue;}
  if(!s&&!k){pieces[121].push({a:u,b:v,y:r.y});continue;}
  const n=m(s*s+k*k);assert(n);const re=m((u*s+v*k)*iv[n]),im=m((v*s-u*k)*iv[n]);assert.equal(m(re*s-im*k),u);assert.equal(m(im*s+re*k),v);pieces[11*re+im].push({a:s,b:k,y:r.y});
 }
 // Directly evaluate every pair of local forms on each row; no precomputed
 // compatible-map lookup table from the fast implementation is used.
 const tables=pieces.map(rs=>{const c=new Uint16Array(14641);for(let a=0;a<121;a++)for(let b=0;b<121;b++)for(const r of rs){if(m(Math.floor(a/11)*r.a+(a%11)*r.b)===r.y[0]&&m(Math.floor(b/11)*r.a+(b%11)*r.b)===r.y[1])c[a*121+b]++;}return c});
 const caps=[];
 for(let direction=0;direction<=11;direction++){
  const local=tables.map(t=>{const mx=new Uint16Array(121);for(let a=0;a<121;a++)for(let b=0;b<121;b++){let c=direction===11?b:11*m(Math.floor(a/11)+direction*Math.floor(b/11))+m(a%11+direction*(b%11));mx[c]=Math.max(mx[c],t[a*121+b]);}return mx});
  let best=0;
  for(const [a,b,c,e] of forms){let sum=zero;for(let l=0;l<122;l++){let i;if(l===121)i=11*c+e;else{let re=Math.floor(l/11),im=l%11; // evaluate on basis vectors (1,lambda), (i,lambda*i)
    i=11*m(a+c*re+e*im)+m(b-c*im+e*re);}sum+=local[l][i];}best=Math.max(best,sum)}
  caps.push(best);
 }
 return {beta,d:dd,e:ee,rows:rows.length,zero,impossible,directionalCaps:caps,cap:Math.min(...caps)};
}
const result=[audit(0,0,7),audit(6,0,2),audit(1,1,3)];assert.equal(result[0].cap,146);assert.equal(result[1].cap,146);assert.equal(result[2].directionalCaps[0],155);assert.equal(result[2].directionalCaps[11],152);
console.log(JSON.stringify({status:'PASS',result},null,2));
