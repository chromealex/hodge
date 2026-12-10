import {readFileSync,writeFileSync} from 'node:fs';
const d=JSON.parse(readFileSync('/tmp/ar110-base-filtered.json','utf8')),m=x=>((x%11)+11)%11;
function shift(c,a){let r=c.slice(),b=1;for(let j=1;j<=4;j++){b=m(b*(a-j+1)*[0,1,6,4,3][j]);for(let i=j;i<5;i++)r[i]=m(r[i]+(j%2?-1:1)*b*c[i-j]);}return r}
const assert=(x,s)=>{if(!x)throw Error(s)};const iv=[0,1,6,4,3,9,2,8,7,5,10];
let counts=Array.from({length:11},()=>Array.from({length:11},()=>Array.from({length:11},()=>Array(11).fill(0))));
const byBeta=Array.from({length:11},()=>[]),thirdCounts=Array.from({length:11},()=>Array(11).fill(0));
for(const r of d.all){let S=r.cs[0][1],s=m(S-2);const base=r.cs.map((c,i)=>c.map((v,j)=>m(v-d.P[i][j])));assert(m(base.reduce((n,c)=>n+c[2],0))===m(2*s),'sum');let ss=r.cs.map((c,i)=>Array.from({length:11},(_,a)=>shift(c,a).map((v,j)=>m(v-d.P[i][j]))));
for(let a=0;a<11;a++)for(let b=0;b<11;b++){let c=m(-a-b),ds=[ss[0][a],ss[1][b],ss[2][c]],v=ds.map(c=>c[2]),u=ds.map(c=>c[3]),w=ds.map(c=>c[4]);assert(m(v[0]+v[1]+v[2])===m(2*s),'sum shift');let beta=s?m(v[2]*iv[s]):null;if(!s&&v[2])continue;let k=m(2*v[0]),n=m(2*u[0]+4*u[1]+5*u[2]),y=[m(w[0]+w[2]),w[1]],row={t:r.t,ex:[a,b,c],S,s,k,u,n,y};
for(const be of beta===null?Array.from({length:11},(_,i)=>i):[beta]){byBeta[be].push(row);thirdCounts[be][S]++;for(let slope=0;slope<11;slope++){if(s){let e=m((n-slope*k)*iv[s]);counts[be][slope][e][S]++}else if(n===m(slope*k)){for(let e=0;e<11;e++)counts[be][slope][e][S]++}}}
}}
let fourth=[];for(let beta=0;beta<11;beta++){let best=0,arg=null;for(let dd=0;dd<11;dd++)for(let ee=0;ee<11;ee++){let n=counts[beta][dd][ee].reduce((a,b)=>a+b,0);if(n>best){best=n;arg=[dd,ee,counts[beta][dd][ee]]}}fourth.push({beta,third:thirdCounts[beta].reduce((a,b)=>a+b,0),thirdByS:thirdCounts[beta],best,arg})}
const report={thirdMax:Math.max(...fourth.map(r=>r.third)),fourthMax:Math.max(...fourth.map(r=>r.best)),fourth};assert(report.thirdMax===14707&&report.fourthMax===1407,'AR110 maxima');console.log(JSON.stringify(report));
writeFileSync('/tmp/ar110-sieve-data.json',JSON.stringify({byBeta,counts,report}));
