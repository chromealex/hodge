function joint107(data){
 const m=x=>((x%11)+11)%11;
 const as=(b,msg)=>{if(!b)throw Error(msg)};
 function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return Math.imul((x+(x>>>4))&0x0f0f0f0f,0x01010101)>>>24}
 const slopes=[];
 for(let s=0;s<11;s++){
  const rows=data.rows.filter(r=>r.n===m(s*r.k)),n=rows.length,nw=Math.ceil(n/32);
  const a=[],b=[];
  for(let i=0;i<11;i++)for(let j=0;j<11;j++)for(let k=0;k<11;k++){
   let x=new Uint32Array(nw),y=new Uint32Array(nw),cx=0,cy=0;
   for(let h=0;h<n;h++){const r=rows[h],v=m(i*r.k+j*r.u[0]+k*r.u[1]);if(v===r.y[0]){x[h>>>5]|=1<<(h&31);cx++}if(v===r.y[1]){y[h>>>5]|=1<<(h&31);cy++}}
   a.push({coeff:[i,j,k],count:cx,bits:x});b.push({coeff:[i,j,k],count:cy,bits:y});
  }
  as(a.length===1331&&b.length===1331,"all maps");
  a.sort((x,y)=>y.count-x.count);b.sort((x,y)=>y.count-x.count);
  let best=0,example=null,pairsTested=0;
  for(const x of a){if(x.count<=best)break;for(const y of b){if(y.count<=best)break;let c=0;for(let i=0;i<nw;i++)c+=pop(x.bits[i]&y.bits[i]);pairsTested++;if(c>best){best=c;example=[x.coeff,y.coeff]}}}
  as(best<=Math.min(a[0].count,b[0].count),"bound");
  const actual=rows.filter(r=>example.every((v,i)=>m(v[0]*r.k+v[1]*r.u[0]+v[2]*r.u[1])===r.y[i]));
  as(actual.length===best,"witness of max");as(actual.some(r=>r.t===980891&&r.k===0&&r.u.every(v=>v===0)&&r.w.every(v=>v===0)),"known P");
  slopes.push({s,fourth:n,scalarMax:[a[0].count,b[0].count],jointMax:best,example,pairsTested,exampleRows:actual.map(r=>({t:r.t,ex:r.ex}))});
 }
 return {status:"PASS",slopes,max:Math.max(...slopes.map(s=>s.jointMax)),totalMapPairs:11*1331**2,intersectionsComputed:slopes.reduce((n,s)=>n+s.pairsTested,0)}
}
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(process.argv[2]||new URL('./ar107-zero-second.json',import.meta.url),'utf8'));
console.log(JSON.stringify(joint107(d),null,2));
