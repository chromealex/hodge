// Stage 230: independent exact polynomial/discriminant replay from historical trace inputs.
// This does not recount finite-field points or prove an ordinary-to-absolute Hodge bridge.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const abs=n=>n<0n?-n:n;
const rows=[
{p:13n,T1:79n,T2:56369n,sf:166n},
{p:31n,T1:1087n,T2:1456787n,sf:193n},
{p:43n,T1:-1653n,T2:15348437n,sf:282n}];
const cyclo=[[-1n,1n],[1n,1n],[1n,1n,1n],[1n,0n,1n],[1n,1n,1n,1n,1n],[1n,-1n,1n],[1n,0n,0n,0n,1n],[1n,-1n,1n,-1n,1n],[1n,0n,-1n,0n,1n]];
const divide=(p,d)=>{let r=p.slice();for(let i=r.length-1;i>=d.length-1;i--){let c=r[i];for(let j=0;j<d.length;j++)r[i-d.length+1+j]-=c*d[j];}return r.slice(0,d.length-1).every(v=>v===0n)};
const evalP=(p,x)=>p.reduceRight((s,c)=>s*x+c,0n);
const sqrt=n=>{if(n<0n)throw Error("negative");if(n===0n)return 0n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}};
const mod=(a,p)=>(a%p+p)%p,pow=(a,e,p)=>{let r=1n;a=mod(a,p);while(e){if(e&1n)r=mod(r*a,p);a=mod(a*a,p);e>>=1n}return r};
const local=(d,l)=>{let v=0;while(d%l===0n){v++;d/=l}let s=pow(d,(l-1n)/2n,l);return [v%2,s===1n?1:-1]};
const out=[];
for(const {p,T1,T2,sf} of rows){
 const n=p*p,keep=[];
 test((T1*T1-T2)%2n===0n,"Newton parity");
 for(const eps of [1n,-1n]){
  let a=eps*n-T1,b=(T1*T1-T2)/2n+eps*n*a,c=b-2n*n*n;
  const disc=a*a-4n*c;
  if(disc>=0n&&abs(a)<=4n*n&&4n*n*n-2n*n*a+c>=0n&&4n*n*n+2n*n*a+c>=0n)keep.push({eps,a,b});
 }
 test(keep.length===1,"unique purity candidate");
 const {eps,a,b}=keep[0],Q=[n**4n,a*n*n,b,a,1n];
 const norm=Q.map((q,i)=>q*n**BigInt(i));
 for(const d of cyclo)test(!divide(norm,d),"no cyclotomic factor");
 const prod=evalP(Q,n)*evalP(Q,-n);
 test(prod>0n&&prod%sf===0n,"class divisibility");const r=sqrt(prod/sf);test(r*r===prod/sf,"square witness");
 const l193=local(sf,193n),l53=local(sf,53n);
 out.push({p:String(p),epsilon:String(eps),a:String(a),b:String(b),class:String(sf),squareWitness:String(r),Q193:l193,Q53:l53});
}
for(const [i,j] of [[1,2],[0,1]])test(JSON.stringify(out[i].Q193)!==JSON.stringify(out[j].Q193),"incompatible pair");
const zvals=[[1331n,8n],[125n,27n]];
for(const [i,js] of [[0,[1,2]],[1,[0,1]]])for(const j of js){const [a,b]=zvals[i],p=rows[j].p;test(mod(a,p)!==0n&&mod(b,p)!==0n&&mod(a-b,p)!==0n&&p%6n===1n,"good reduction");}
return {status:"PASS",checks,rows:out};
}
console.log(JSON.stringify(audit(),null,2));
