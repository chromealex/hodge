import {readFileSync} from 'node:fs';
function replay(log){
 const fail=m=>{throw Error(m)},check=(b,m)=>{if(!b)fail(m)};
 const int=n=>Number.isSafeInteger(n), prime=n=>{if(!int(n)||n<2)return false;for(let i=2;i<=n/i;i++)if(n%i===0)return false;return true};
 const extract=(line,prefix)=>JSON.parse(line.slice(prefix.length));
 const lines=log.split(/\r?\n/);const records=lines.filter(x=>x.startsWith("AR56_CERT_"));
 check(records.length>=2,"missing certificate");
 check(records[0].startsWith("AR56_CERT_HEADER ")&&records.at(-1).startsWith("AR56_CERT_FOOTER "),"header/footer order");
 const h=extract(records[0],"AR56_CERT_HEADER ");check(Array.isArray(h)&&h.length===10,"header shape");
 const [version,A,C,p,r,q,N,rk,qclass,cols]=h;
 check(version===1&&int(A)&&A>1&&int(C)&&C>1&&prime(p)&&prime(r)&&prime(q)&&p!==r&&p>2&&r>2&&q>Math.max(p,r)&&q<=10000&&N===p*r&&int(rk)&&rk>=0&&rk<=N&&int(qclass)&&qclass>=0,"header bounds");
 const Q=BigInt(q),gcd=(a,b)=>b?gcd(b,a%b):a;
 check(gcd(BigInt(A),BigInt(C))===1n&&BigInt(A)*BigInt(C)%Q!==0n,"core scope");
 const mod=x=>(x%Q+Q)%Q,pow=(a,n)=>{let b=1n;a=mod(a);while(n){if(n%2n)b=mod(b*a);a=mod(a*a);n/=2n}return b};
 const vec=v=>Array.isArray(v)&&v.length===N&&v.every(x=>int(x)&&x>=0&&x<q);
 check(Array.isArray(cols)&&cols.length===1+(N-1)/2+qclass&&cols.every(vec)&&cols[0].every(x=>x===0),"matrix shape");
 function rank(vs){let a=vs.map(v=>v.map(BigInt)),k=0;for(let j=0;j<N&&k<a.length;j++){let i=k;while(i<a.length&&!a[i][j])i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];let u=pow(a[k][j],Q-2n);a[k]=a[k].map(x=>mod(x*u));for(let l=k+1;l<a.length;l++){let c=a[l][j];a[l]=a[l].map((x,b)=>mod(x-c*a[k][b]))}k++}return k}
 check(rank(cols)===rk,"image rank");
 const dot=(a,b)=>mod(a.reduce((s,x,i)=>s+BigInt(x)*BigInt(b[i]),0n));
 const scope=t=>t%q!==0&&mod(pow(BigInt(C),BigInt(r))-pow(BigInt(A),BigInt(p))*pow(BigInt(t),BigInt(N)))!==0n;
 let excluded=0,survived=0,skipped=0;const seen=new Set();
 for(const line of records.slice(1,-1)){
  check(line.startsWith("AR56_CERT_ROW "),"unexpected record");const row=extract(line,"AR56_CERT_ROW ");check(Array.isArray(row)&&row.length===4,"row shape");
  const [t,status,z,w]=row;check(int(t)&&t>0&&t<q*q&&scope(t)&&!seen.has(t)&&vec(z),"row scope/duplicate/vector");seen.add(t);
  if(status===1){check(vec(w)&&cols.every(c=>dot(w,c)===0n)&&dot(w,z)===1n,"invalid separating functional");excluded++}
  else if(status===0){check(Array.isArray(w)&&w.length===0&&rank([...cols,z])===rk,"invalid surviving row");survived++}
  else fail("invalid row status");
 }
 for(let t=1;t<q*q;t++)if(t%q){if(scope(t))check(seen.has(t),"missing eligible residue "+t);else skipped++}
 const footer=extract(records.at(-1),"AR56_CERT_FOOTER ");check(JSON.stringify(footer)===JSON.stringify([excluded,survived,skipped,rk,N]),"footer counts");
 check(excluded+survived+skipped===q*(q-1),"coverage");
 return {status:"PASS_LINEAR_ONLY",A,C,p,r,q,N,rank:rk,excluded,survived,skipped,arithmeticProvenance:"not independently verified"};
}

function batchReplay(log){
 const lines=log.split(/\r?\n/),assert=(ok,m)=>{if(!ok)throw Error(m)};
 assert(!lines.some(l=>/^\s*\*{3}/.test(l)&&!/^\s*\*{3}\s+Warning:/.test(l)),"GP error");
 const cert=lines.filter(l=>l.startsWith("AR57_BNF_CERTIFIED "));
 assert(cert.length===1,"expected one certification marker");
 const begin=lines.filter(l=>l.startsWith("AR57_BATCH_START ")),end=lines.filter(l=>l.startsWith("AR57_BATCH_COMPLETE "));
 assert(begin.length===1&&end.length===1,"missing/duplicate batch boundary");
 const [A,C,p,r,qs]=JSON.parse(begin[0].slice("AR57_BATCH_START ".length));
 assert(Array.isArray(qs)&&qs.length>0&&new Set(qs).size===qs.length,"q list");
 const start=lines.indexOf(begin[0]),stop=lines.indexOf(end[0]);
 assert(lines.indexOf(cert[0])<start&&start<stop,"marker order");
 let results=[],block=null,active=null;
 for(const l of lines.slice(start+1,stop)){
  if(l.startsWith("AR57_Q_START ")){assert(block===null&&active===null,"nested q start");active=Number(l.slice("AR57_Q_START ".length));assert(active===qs[results.length],"q order");}
  if(l.startsWith("AR56_CERT_HEADER ")){assert(active!==null&&block===null,"unexpected header");block=[l];}
  else if(l.startsWith("AR56_CERT_")){assert(block!==null,"record outside block");block.push(l);
   if(l.startsWith("AR56_CERT_FOOTER ")){const x=replay(block.join("\n"));assert(x.A===A&&x.C===C&&x.p===p&&x.r===r&&x.q===active,"batch/core mismatch");results.push(x);block=null;active=null;}
  }
 }
 assert(block===null&&active===null&&results.length===qs.length,"incomplete batch");
 assert(lines.filter(l=>l.startsWith("AR56_CERT_HEADER ")).length===results.length&&lines.filter(l=>l.startsWith("AR56_CERT_FOOTER ")).length===results.length,"stray blocks");
 const expected=results.map(x=>[x.q,x.excluded,x.survived,x.skipped,x.rank,x.N]);
 assert(JSON.stringify(JSON.parse(end[0].slice("AR57_BATCH_COMPLETE ".length)))===JSON.stringify(expected),"batch summary");
 return {status:"PASS_BATCH_LINEAR_ONLY",field:{A,C,p,r},qCount:results.length,excluded:results.reduce((a,x)=>a+x.excluded,0),survived:results.reduce((a,x)=>a+x.survived,0),skipped:results.reduce((a,x)=>a+x.skipped,0),results,arithmeticProvenance:"not independently verified"};
}
function selftest(){
 const block=q=>{const N=15,e=i=>Array.from({length:N},(_,j)=>+(i===j)),cols=[Array(N).fill(0),...Array.from({length:7},(_,i)=>e(i))];let a=["AR57_Q_START "+q,"AR56_CERT_HEADER "+JSON.stringify([1,2,3,3,5,q,N,7,0,cols])];for(let t=1;t<q*q;t++)if(t%q)a.push("AR56_CERT_ROW "+JSON.stringify([t,1,e(7),e(7)]));a.push("AR56_CERT_FOOTER "+JSON.stringify([q*(q-1),0,0,7,N]));return a.join("\n")};
 const good=["AR57_BNF_CERTIFIED []","AR57_BATCH_START [2,3,3,5,[7,11]]",block(7),block(11),"AR57_BATCH_COMPLETE [[7,42,0,0,7,15],[11,110,0,0,7,15]]"].join("\n");
 const r=batchReplay(good);if(r.excluded!==152||r.qCount!==2)throw Error("fixture");
 const mutations=[good.replace("AR57_BNF_CERTIFIED []",""),good.replace("AR57_Q_START 11","AR57_Q_START 7"),good.replace(block(11),""),good.replace("[11,110,0,0,7,15]","[11,109,0,0,7,15]"),good.replace("AR57_BATCH_COMPLETE","INCOMPLETE"),good+"\n  *** error",good.replace("AR57_BNF_CERTIFIED []","AR57_BNF_CERTIFIED []\nAR57_BNF_CERTIFIED []"),good.replace("AR57_BATCH_START [2,3,3,5,[7,11]]","AR57_BATCH_START [2,4,3,5,[7,11]]")];
 let rejected=0;for(const m of mutations){try{batchReplay(m)}catch{rejected++;continue}throw Error("mutation accepted")}
 return {status:"PASS",syntheticBatches:1,syntheticRows:152,mutationsRejected:rejected};
}
try{const arg=process.argv[2];console.log(JSON.stringify(arg==='--selftest'?selftest():batchReplay(readFileSync(arg,'utf8')),null,2));}catch(e){console.error('AR57_FAIL',e.message);process.exitCode=1;}
