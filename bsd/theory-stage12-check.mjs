function ck(ok,msg){if(!ok)throw Error(msg)}

function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}

function prime(x){if(x<2)return false;for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true}

function pointCount(n,l){
 ck(Number.isSafeInteger(n)&&n>=1&&n<=100000&&prime(l)&&l<=100000&&l>2&&n%l!==0,"point-count domain");
 const sq=new Uint8Array(l);
 for(let y=0;y<l;y++)sq[y*y%l]++;
 let count=1;const a=(n%l)**2%l;
 for(let x=0;x<l;x++){
  const t=((x*x%l-a)*x%l+l)%l;
  count+=sq[t];
 }
 return count;
}

function heckeCertificate(n,exclude=[],limit=10000){
 ck(Number.isSafeInteger(n)&&n>=1&&n<=100000&&Number.isInteger(limit)&&limit>=3&&limit<=100000,"bounds");
 ck(exclude.every(x=>Number.isSafeInteger(x)&&prime(x)),"excluded primes");
 const omit=new Set(exclude),rows=[];let d=0;
 for(let l=3;l<=limit;l+=4){
  if(omit.has(l)||n%l===0||!prime(l))continue;
  const count=pointCount(n,l),trace=l+1-count;
  ck(trace===0,"inert trace");
  d=gcd(d,count);rows.push({l,trace,pointCount:count,gcd:d});
  if(d===4)return {n,excluded:exclude,rows,annihilator:d,status:"PASS"};
 }
 return {n,excluded:exclude,rows,annihilator:d,status:"INCOMPLETE"};
}

function run(){
 const controls=[[],[3],[3,7,11,19,23],[3,5,7,11,13,19,23,31,43,47]].map(s=>heckeCertificate(34,s));
 ck(controls.every(x=>x.status==="PASS"&&x.annihilator===4),"Hecke controls");
 // Check the point count independently by pairwise enumeration at every selected prime.
 let oracle=0;
 for(const c of controls)for(const r of c.rows){
  const l=r.l;let total=1;
  for(let x=0;x<l;x++)for(let y=0;y<l;y++)if(((y*y-x*x*x+34*34*x)%l+l)%l===0)total++;
  ck(total===r.pointCount,"point count oracle");oracle++;
 }
 return {controls,pointCountOracleChecks:oracle,tests:"PASS"};
}

const args=process.argv.slice(2);
console.log(JSON.stringify(args.length?heckeCertificate(Number(args[0]),args.slice(1).map(Number)):run(),null,2));
