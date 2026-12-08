function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}

function Q(a,b=1n){if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function cap(x){return cmp(x,Q(1n))>0?Q(1n):x}

function connectivity(p,d){p=nn(p);if(cmp(p,Q(1n))>0||typeof d!=="bigint"||d<1n)throw Error("0<=p<=1 and integer d>=1");const z=mul(Q(18n),p);if(cmp(z,Q(1n))>=0)return {p,d,branchingUpper:z,subcritical:false,correlationUpper:Q(1n)};if(d>4096n)throw Error("diagnostic materialization distance <=4096");return {p,d,branchingUpper:z,subcritical:true,correlationUpper:cap(div(Q(z[0]**d,z[1]**d),sub(Q(1n),z)))}}

function budget(beta,k){beta=nn(beta);if(typeof k!=="bigint"||k<1n)throw Error("k>=1");const v=connectivity(cap(mul(Q(4n),beta)),2n*k);return {...v,beta,k,actualStrongCouplingBoundCertified:v.subcritical,actualWeakCouplingGapCertified:false,physicalGapCertified:false,continuumCertified:false}}

function signFace(a,b){if(a.length!==4||b.length!==4||[...a,...b].some(x=>x!==1n&&x!==-1n))throw Error("four central signs per replica");let values=[];for(let mask=0;mask<16;mask++){let x=1n,y=1n;for(let i=0;i<4;i++){const flip=(mask>>i)&1;x*=flip?b[i]:a[i];y*=flip?a[i]:b[i]}values.push(x+y)}const min=values.reduce((x,y)=>x<y?x:y),base=values[0];return {values,min,base,span:base-min,fullSwapInvariant:values.every((x,i)=>x===values[15-i])}}

function swapAudit(){// Two plaquette hyperedges sharing one link, all variables central +/-1, integer weight 2^(sum trace+2).
 const faces=[[0,1,2,3],[3,4,5,6]],n=7,j=0;let checks=0;
 const bits=x=>Array.from({length:n},(_,i)=>(x>>i)&1?-1n:1n);
 for(let a=0;a<128;a++)for(let b=0;b<128;b+=7){const u=bits(a),v=bits(b);
 for(let mask=0;mask<4;mask++){const f=faces.map(F=>signFace(F.map(i=>u[i]),F.map(i=>v[i])));const weight=(x,active)=>active?(2n**(x.base+2n)-2n**(x.min+2n)):2n**(x.min+2n);const w=f.reduce((s,x,i)=>s*weight(x,(mask>>i)&1),1n);let connected=new Set([j]),changed=true;while(changed){changed=false;for(let i=0;i<2;i++)if(((mask>>i)&1)&&faces[i].some(e=>connected.has(e)))for(const e of faces[i])if(!connected.has(e)){connected.add(e);changed=true}}
 const uu=u.map((x,i)=>connected.has(i)?x:v[i]),vv=v.map((x,i)=>connected.has(i)?x:u[i]);const ff=faces.map(F=>signFace(F.map(i=>uu[i]),F.map(i=>vv[i])));const ww=ff.reduce((s,x,i)=>s*weight(x,(mask>>i)&1),1n);if(w!==ww||uu[j]!==u[j]||vv[j]!==v[j])throw Error("swap invariance");checks++}}
 return checks}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0;T("zero coupling",()=>eq(budget(Q(0n),10n).correlationUpper,Q(0n)));T("strong coupling",()=>eq(budget(Q(1n,144n),3n).correlationUpper,Q(1n,32n)));T("distance decay",()=>cmp(budget(Q(1n,144n),10n).correlationUpper,budget(Q(1n,144n),5n).correlationUpper)<0);T("noncontractive flagged",()=>!budget(Q(1n),10n).subcritical);T("flat pair saturates",()=>{const v=signFace([1n,1n,1n,1n],[-1n,-1n,-1n,-1n]);return v.base===2n&&v.min===-2n&&v.span===4n&&v.fullSwapInvariant});T("identical pair inactive",()=>signFace([1n,-1n,1n,-1n],[1n,-1n,1n,-1n]).span===0n);T("cluster swap invariance",()=>swapAudit()===128*19*4);T("scope flags",()=>!budget(Q(1n,144n),1n).actualWeakCouplingGapCertified&&!budget(Q(1n,144n),1n).physicalGapCertified);T("invalid",()=>[()=>budget(Q(-1n),1n),()=>budget(Q(1n),0n),()=>connectivity(Q(2n),1n)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n,actualWeakCouplingGapCertified:false}}

export {budget,connectivity,signFace,swapAudit,audit};
