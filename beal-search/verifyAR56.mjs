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
function selftest(){
 const h=[1,2,3,3,5,7,15,7,0];const N=15;const e=i=>Array.from({length:N},(_,j)=>+(i===j));const cols=[Array(N).fill(0),...Array.from({length:7},(_,i)=>e(i))];h.push(cols);
 const head="AR56_CERT_HEADER "+JSON.stringify(h),rows=[];for(let t=1;t<49;t++)if(t%7)rows.push("AR56_CERT_ROW "+JSON.stringify([t,1,e(7),e(7)]));const footer="AR56_CERT_FOOTER "+JSON.stringify([42,0,0,7,15]);
 const assemble=(H,R,F)=>[H,...R,F].join("\n");
 const good=assemble(head,rows,footer),r=replay(good);if(r.excluded!==42)throw Error("fixture");
 const mixed=rows.slice();mixed[0]="AR56_CERT_ROW "+JSON.stringify([1,0,e(0),[]]);const r2=replay(assemble(head,mixed,"AR56_CERT_FOOTER [41,1,0,7,15]"));if(r2.survived!==1)throw Error("surviving fixture");
 const bad=[assemble(head,rows.slice(1),footer),assemble(head,[...rows,rows[0]],footer),assemble(head,["AR56_CERT_ROW "+JSON.stringify([1,1,e(7),e(0)]),...rows.slice(1)],footer),assemble(head,mixed,footer),assemble(head,["AR56_CERT_ROW "+JSON.stringify([1,0,e(7),[]]),...rows.slice(1)],"AR56_CERT_FOOTER [41,1,0,7,15]"),assemble(head,rows,"AR56_CERT_FOOTER [42,0,0,6,15]"),assemble(head,["AR56_CERT_ROW "+JSON.stringify([7,1,e(7),e(7)]),...rows.slice(1)],footer)];
 for(const x of bad){let rejected=false;try{replay(x)}catch{rejected=true}if(!rejected)throw Error("mutation accepted")}
 return {status:"PASS",syntheticAccepted:2,mutationsRejected:bad.length};
}
try {const arg=process.argv[2];console.log(JSON.stringify(arg==='--selftest'?selftest():replay(readFileSync(arg,'utf8')),null,2));}catch(e){console.error('AR56_FAIL',e.message);process.exitCode=1;}
