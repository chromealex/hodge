function ck(ok,msg){if(!ok)throw Error(msg)}

function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}

function prepare(s47,s48,s49,certificate){
 const m=new Map();
 for(const r of s47.rows){ck(!m.has(r.n)&&r.rank===certificate(r.n,r.points).lower&&certificate(r.n,r.points).upper===2,"stage47 rank "+r.n);m.set(r.n,r)}
 for(const s of [s48,s49]){
  const seen=new Set();
  for(const r of s.rows){const p=m.get(r.n),c=certificate(r.n,r.points);ck(p&&!seen.has(r.n)&&r.rank>p.rank&&same(r.points.slice(0,p.points.length),p.points)&&r.rank===c.lower&&c.upper===2,"rank transition "+r.n);
   if(r.rank===2)ck(r.analytic?.interval?.positive,"missing analytic rank "+r.n);seen.add(r.n);m.set(r.n,r)}
 }
 const rows=[...m.values()].filter(r=>r.rank<2).sort((a,b)=>a.n-b.n).map(({n,rank,points})=>({n,rank,points}));
 const summary={family:m.size,previousEqualRanks:m.size-rows.length,targets:rows.length,initialZero:rows.filter(r=>r.rank===0).length,initialOne:rows.filter(r=>r.rank===1).length};
 ck(summary.family===s49.summary.family&&summary.previousEqualRanks===s49.summary.globalEqualRanks&&summary.targets===s49.summary.unresolvedGlobal&&summary.initialZero===s49.summary.rankZeroLower&&summary.initialOne===s49.summary.rankOneLower,"prior coverage");
 return {summary,rows}
}

function contact(n,ds,order,L,T){
 const off=[0,-n,n],d=BigInt(ds[order[0]]),e=BigInt(ds[order[1]]),h=BigInt(off[order[0]]-off[order[1]]);
 const gcd=(a,b)=>T.gcd(a<0n?-a:a,b<0n?-b:b);
 if(d===e)return {P:["1","1","0"],scales:["1","1","1"],normalized:[d,e,h].map(String)};
 const g=gcd(gcd(d,e),h),D=d/g,E=e/g,J=h/g;
 const A=gcd(E,J),B=gcd(D,J),Z=gcd(D,E);
 let v=[D*A*A,E*B*B,J*Z*Z],q=v.reduce(gcd,0n);v=v.map(x=>x/q);
 const X=BigInt(4*L),U=BigInt(L),lim=v[0]*X*X+(v[2]<0n?-v[2]:v[2])*U*U;
 ck(v[0]>0n&&v[1]>0n&&lim<=BigInt(Number.MAX_SAFE_INTEGER)&&v[1]<=BigInt(Number.MAX_SAFE_INTEGER),"unsafe contact arithmetic");
 const [a,b,c]=v.map(Number);
 for(let t=1;t<=L;t++)for(let x=0;x<=4*L;x++){
  const num=a*x*x-c*t*t;if(num<0||num%b)continue;
  const z=num/b,y=Math.floor(Math.sqrt(z));if(y*y!==z)continue;
  const p0=[A*BigInt(x),B*BigInt(y),Z*BigInt(t)],k=p0.reduce(gcd,0n);if(!k)continue;const p=p0.map(x=>x/k);
  ck(d*p[0]**2n-e*p[1]**2n===h*p[2]**2n,"invalid conic contact");
  return {P:p.map(String),scales:[A,B,Z].map(String),normalized:v.map(String)};
 }
 return null
}

function classList(n,C){return C.positiveClasses(n).sort((a,b)=>Math.max(...a)-Math.max(...b)||a[0]-b[0]||a[1]-b[1])}

function rowSearch(r,H,L,T,B,C,Q){
 ck(Number.isSafeInteger(H)&&H>=1&&H<=4096&&Number.isSafeInteger(L)&&L>=1&&L<=512,"bounds");
 const points=r.points.slice();let space=C.span(r.n,points);
 ck(B.certificate(r.n,points).lower===r.rank&&space.size===2**(r.rank+1),"prior rank "+r.n);
 const cs=classList(r.n,C),hits=[],trials=[];
 const counters={missingClasses:0,charts:0,contacts:0,modelsSearched:0,exactQuarticTests:0,reductionSteps:0};
 for(const ds of cs){
  if(points.length===2)break;
  if(space.has(ds.slice(0,2).join(",")))continue;
  counters.missingClasses++;const models=[];
  for(const order of [[0,1,2],[0,2,1],[1,2,0]]){
   counters.charts++;const con=contact(r.n,ds,order,L,T);if(!con)continue;
   counters.contacts++;
   const R=Q.minimize(Q.quartic(r.n,ds,order,con.P),r.n);counters.reductionSteps+=R.steps;
   models.push({order,con,R})
  }
  models.sort((a,b)=>a.R.reducedScore<b.R.reducedScore?-1:a.R.reducedScore>b.R.reducedScore?1:0);
  const m=models[0];if(!m){trials.push({ds,contacts:0,selected:null,tested:0,hit:false});continue}
  counters.modelsSearched++;
  const h=Q.search(r.n,ds,m.order,m.con.P,m.R,H);counters.exactQuarticTests+=h.tested;
  trials.push({ds,contacts:models.length,selected:m.order,score:String(m.R.reducedScore),tested:h.tested,hit:!!h.point});
  if(!h.point)continue;
  const cert=B.certificate(r.n,[...points,h.point]);ck(cert.lower===points.length+1&&cert.upper===2,"rank jump "+r.n);
  const hit={ds,order:m.order,contact:m.con.P,normalizedContact:m.con,matrix:m.R.M.map(String),scale:String(m.R.scale),quartic:m.R.f.map(String),originalScore:String(m.R.originalScore),reducedScore:String(m.R.reducedScore),parameters:h.parameters,originalParameters:h.originalParameters,point:h.point,certificate:cert};
  ck(Q.verifyHit(r.n,hit),"quartic witness");points.push(h.point);space=C.span(r.n,points);ck(space.size===2**(points.length+1),"span rank");hits.push(hit);
 }
 const cert=B.certificate(r.n,points);ck(cert.lower===points.length&&cert.upper===2,"final rank");
 return {n:r.n,previousRank:r.rank,rank:points.length,points,hits,counters,trials}
}

function summarize(rows,start,end,H,L){
 const stats={missingClasses:0,charts:0,contacts:0,modelsSearched:0,exactQuarticTests:0,reductionSteps:0};
 for(const r of rows)for(const k of Object.keys(stats))stats[k]+=r.counters[k];
 return {start,end,targets:rows.length,height:H,contactBound:L,...stats,zeroToOne:rows.filter(r=>r.previousRank===0&&r.rank===1).length,zeroToTwo:rows.filter(r=>r.previousRank===0&&r.rank===2).length,oneToTwo:rows.filter(r=>r.previousRank===1&&r.rank===2).length,newRankTwo:rows.filter(r=>r.rank===2).length,independentPoints:rows.reduce((s,r)=>s+r.hits.length,0),rankOneLower:rows.filter(r=>r.rank===1).length,rankZeroLower:rows.filter(r=>r.rank===0).length}
}

function batch(targets,start,end,H,L,T,B,C,Q){
 ck(Number.isInteger(start)&&Number.isInteger(end)&&start>=0&&end>start&&end<=targets.rows.length,"batch bounds");
 const rows=targets.rows.slice(start,end).map(r=>rowSearch(r,H,L,T,B,C,Q));
 return {summary:summarize(rows,start,end,H,L),rows}
}

function verify(targets,result,T,B,C,Q){
 const {start,end,height:H,contactBound:L}=result.summary,old=targets.rows.slice(start,end);
 ck(old.length===result.rows.length&&start>=0&&end<=targets.rows.length&&end>start,"batch coverage");
 for(let i=0;i<old.length;i++){
  const r=old[i],s=result.rows[i],p=r.points.slice();
  ck(r.n===s.n&&s.previousRank===r.rank&&same(p,s.points.slice(0,p.length)),"prefix "+r.n);
  const classes=classList(r.n,C);
  const trials=s.trials;ck(trials.length===s.counters.missingClasses&&s.counters.charts===3*trials.length&&s.counters.contacts===trials.reduce((a,t)=>a+t.contacts,0)&&s.counters.modelsSearched===trials.filter(t=>t.selected).length&&s.counters.exactQuarticTests===trials.reduce((a,t)=>a+t.tested,0)&&trials.filter(t=>t.hit).length===s.hits.length,"trial accounting");
  let j=0;
  for(const t of trials){
   ck(p.length<2&&classes.some(ds=>same(ds,t.ds))&&!C.span(r.n,p).has(t.ds.slice(0,2).join(","))&&Number.isSafeInteger(t.contacts)&&t.contacts>=0&&t.contacts<=3&&Number.isSafeInteger(t.tested)&&t.tested>=0&&!!t.selected===(t.contacts>0),"trial metadata");
   if(!t.hit)continue;
   const h=s.hits[j++],a=h.parameters[0],b=h.parameters[1];
   ck(same(h.ds,t.ds)&&same(h.order,t.selected)&&Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&a>=0&&a<=H&&Math.abs(b)<=H&&T.gcd(a,Math.abs(b))===1,"hit bounds");
   ck(same(contact(r.n,h.ds,h.order,L,T),h.normalizedContact)&&same(h.contact,h.normalizedContact.P)&&Q.verifyHit(r.n,h),"witness replay");
   p.push(h.point);const cert=B.certificate(r.n,p);ck(cert.lower===p.length&&cert.upper===2&&same(cert,h.certificate),"certificate replay");
  }
  ck(j===s.hits.length&&s.rank===p.length&&same(p,s.points)&&B.certificate(s.n,p).lower===s.rank,"rank replay");
 }
 ck(same(summarize(result.rows,start,end,H,L),result.summary),"summary replay");
 return true
}

function selftest(T,B,C,Q){
 ck(C.selftest()&&Q.selftest(),"existing conic controls");
 let checked=0;
 for(const n of [34,41,65,113,313,995,10011,10145]){
  for(const ds of classList(n,C))for(const order of [[0,1,2],[0,2,1],[1,2,0]]){
   const h=contact(n,ds,order,96,T);if(!h)continue;Q.quartic(n,ds,order,h.P);checked++;
  }
 }
 const r=rowSearch({n:34,rank:0,points:[]},128,96,T,B,C,Q);
 ck(r.rank===2&&r.hits.length===2,"two-point control");
 const targets={rows:[{n:34,rank:0,points:[]}]},report={summary:summarize([r],0,1,128,96),rows:[r]};
 ck(verify(targets,report,T,B,C,Q),"control replay");
 return {contactsChecked:checked,twoPointControl:34,existingControls:true}
}

export {prepare,contact,batch,verify,selftest};
