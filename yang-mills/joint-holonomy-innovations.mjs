function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}

function Q(a,b=1n){if(typeof a!=="bigint"||typeof b!=="bigint"||!b)throw Error("rational");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}

function nn(x){if(!Array.isArray(x)||x.length!==2||typeof x[0]!=="bigint"||typeof x[1]!=="bigint"||x[0]<0n||x[1]<=0n)throw Error("nonnegative rational");return Q(...x)}

function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}

function sub(x,y){return Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}

function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}

function div(x,y){return Q(x[0]*y[1],x[1]*y[0])}

function cmp(x,y){const z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}

function min(x,y){return cmp(x,y)<=0?x:y}

function pow(x,n){return Q(x[0]**n,x[1]**n)}

function count(n,lo=1n){if(typeof n!=="bigint"||n<lo)throw Error("integer count");return n}

function series(q){q=nn(q);if(cmp(q,Q(1n))>=0)throw Error("q<1");return sub(div(add(Q(1n),q),pow(sub(Q(1n),q),3n)),Q(1n))}

function local(beta,m){beta=nn(beta);count(m);const x=div(Q(m),add(mul(Q(4n),beta),Q(2n))),bits=x[0]/x[1],cap=bits>4096n?4096n:bits,q=beta[0]===0n?Q(0n):Q(1n,1n<<cap);return {m,bits,cap,q,epsilon:cmp(q,Q(1n))<0?series(q):null,chiSquared:cmp(q,Q(1n))<0?series(pow(q,2n)):null}}

function budget(beta,groups,r){beta=nn(beta);r=nn(r);const o=Q(1n),z=Q(0n);if(!r[0]||cmp(r,o)>0||!Array.isArray(groups)||!groups.length||groups.length>10000)throw Error("band r in (0,1], nonempty grouped counts");let S=z,T=z,k=0n,valid=true;const details=groups.map(g=>{if(!Array.isArray(g)||g.length!==2)throw Error("[selected per loop, multiplicity]");const [m,c]=g;count(c);const a=local(beta,m);k+=c;if(a.epsilon===null)valid=false;else{S=add(S,mul(Q(c),a.epsilon));T=add(T,mul(Q(c),a.chiSquared))}return {...a,multiplicity:c}});
 if(!valid||cmp(S,o)>=0||cmp(T,o)>=0)return {beta,r,k,details,S:valid?S:null,T:valid?T:null,jointDensityLower:null,jointChiSquaredUpper:null,transferNormSquaredUpper:o,lowBandOverlapSquaredUpper:o,deficitLower:z,informative:false,fullPhysicalGapCertified:false};
 const A=sub(o,S),X=div(T,sub(o,T)),v=min(o,div(X,A));return {beta,r,k,details,S,T,jointDensityLower:A,jointChiSquaredUpper:X,transferNormSquaredUpper:v,lowBandOverlapSquaredUpper:min(o,div(v,pow(r,2n))),deficitLower:div(sub(o,v),Q(2n)),informative:cmp(v,o)<0,fullPhysicalGapCertified:false}}

function parallel(beta,shape,axis,r){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>typeof x!=="bigint"||x<4n)||!Number.isSafeInteger(axis)||axis<0||axis>2)throw Error("3 spatial extents >=4, axis 0..2");const m=shape[axis]/3n,k=shape.reduce((a,x,i)=>i===axis?a:a*x,1n);return {...budget(beta,[[m,k]],r),shape,axis,minimumSelectedPerLoop:m,numberOfLoops:k,selection:"transverse 3-color, longitudinal residues modulo 3"}}

function cycleColor(x,L){return L%2===1&&x===L-1?2:x%2}

function geometry(shape,axis){if(!Array.isArray(shape)||shape.length!==3||shape.some(x=>!Number.isSafeInteger(x)||x<4||x>16)||!Number.isSafeInteger(axis)||axis<0||axis>2)throw Error("implemented extents 4..16");const [a,b]=[0,1,2].filter(i=>i!==axis),V=shape.reduce((x,y)=>x*y,1),str=[1,shape[0],shape[0]*shape[1]],coord=(v,i)=>Math.floor(v/str[i])%shape[i],step=(v,i)=>v+(coord(v,i)===shape[i]-1?1-shape[i]:1)*str[i],edge=(v,i)=>3*v+i;
 const loops=[],sel=new Set();for(let x=0;x<shape[a];x++)for(let y=0;y<shape[b];y++){const c=(cycleColor(x,shape[a])+cycleColor(y,shape[b]))%3;let v=x*str[a]+y*str[b],start=v,es=[],selected=[];for(let j=0;j<shape[axis];j++){const e=edge(v,axis);es.push(e);if(j%3===c){if(sel.has(e))throw Error("not private");sel.add(e);selected.push(e)}v=step(v,axis)}if(v!==start||selected.length<Math.floor(shape[axis]/3))throw Error("loop geometry");loops.push({x,y,c,es,selected})}
 let faces=0;for(let v=0;v<V;v++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const f=[edge(v,i),edge(step(v,i),j),edge(step(v,j),i),edge(v,j)];if(f.filter(e=>sel.has(e)).length>1)throw Error("selected conflict");faces++}
 return {shape,axis,V,faces,loopCount:loops.length,selectedCount:sel.size,minimumSelected:Math.min(...loops.map(l=>l.selected.length)),loops,verified:true}}

function binaryAudit(){// Abstract conditional product density with two binary coordinates; exact calculation of chi-square multiplication and innovations.
 const o=Q(1n),z=Q(0n),h=Q(1n,2n),a=Q(1n,4n),b=Q(1n,3n),states=[-1n,1n],rows=[];
 for(const y of states)for(const e of states){const p=[];for(const x of states)for(const w of states)p.push(mul(Q(1n,4n),mul(add(o,mul(Q(e*x),a)),add(o,mul(Q(e*w),b)))));const chi= p.reduce((s,p)=>add(s,div(pow(sub(p,Q(1n,4n)),2n),Q(1n,4n))),z);rows.push({y,e,p,chi})}
 const f0=(x,w,y)=>Q(x+y*w),data=[];for(const row of rows){let i=0,mean=z,norm=z;for(const x of states)for(const w of states){const f=f0(x,w,row.y),p=row.p[i++];mean=add(mean,mul(p,f));norm=add(norm,mul(p,pow(f,2n)))}data.push({...row,mean,norm})}
 const meanByY=states.map(y=>mul(h,data.filter(d=>d.y===y).reduce((s,d)=>add(s,d.mean),z))),eMean=data.reduce((s,d)=>add(s,pow(sub(d.mean,meanByY[states.indexOf(d.y)]),2n)),z),eNorm=data.reduce((s,d)=>add(s,d.norm),z),X=sub(mul(add(o,pow(a,2n)),add(o,pow(b,2n))),o),A=mul(sub(o,a),sub(o,b));
 return {chiSquared:X,chiProductExact:rows.every(d=>cmp(d.chi,X)===0),conditionalInnovationBound:cmp(eMean,mul(div(X,A),eNorm))<=0,meanByY}
}

function audit(){let n=0;const T=(s,f)=>{if(!f())throw Error(s);n++};const eq=(a,b)=>cmp(a,b)===0,o=Q(1n),z=Q(0n),h=Q(1n,2n),beta=Q(100n),m=3216n;T("zero series",()=>eq(series(z),z));T("known series",()=>eq(series(Q(1n,16n)),Q(977n,3375n)));T("chi-square sharper",()=>cmp(local(beta,m).chiSquared,pow(local(beta,m).epsilon,2n))<0);T("zero beta",()=>eq(budget(z,[[1n,1000000000n]],o).transferNormSquaredUpper,z));T("short loops",()=>!budget(beta,[[1n,1n]],o).informative);T("group equality",()=>{const a=budget(beta,[[m,2n]],o),b=budget(beta,[[m,1n],[m,1n]],o);return eq(a.S,b.S)&&eq(a.T,b.T)&&eq(a.transferNormSquaredUpper,b.transferNormSquaredUpper)});T("sum and lower density",()=>{const a=budget(beta,[[m,3n]],o);return eq(a.S,mul(Q(3n),local(beta,m).epsilon))&&eq(a.jointDensityLower,sub(o,a.S))});T("chi-square tensor upper",()=>{const a=budget(beta,[[m,3n]],o),t=local(beta,m).chiSquared;return cmp(a.jointChiSquaredUpper,sub(pow(add(o,t),3n),o))>=0});T("band scaling",()=>{const a=budget(beta,[[m,3n]],h);return eq(a.lowBandOverlapSquaredUpper,min(o,mul(Q(4n),a.transferNormSquaredUpper)))});T("more loops worsens",()=>cmp(budget(beta,[[m,4n]],o).lowBandOverlapSquaredUpper,budget(beta,[[m,2n]],o).lowBandOverlapSquaredUpper)>0);T("longer loops improve",()=>cmp(budget(beta,[[2n*m,4n]],o).lowBandOverlapSquaredUpper,budget(beta,[[m,4n]],o).lowBandOverlapSquaredUpper)<0);T("large count trivial",()=>!budget(beta,[[m,1000000n]],o).informative);T("huge exponent safe",()=>local(beta,10n**20n).cap===4096n);T("parallel count",()=>{const a=parallel(beta,[10000n,6n,7n],0,o);return a.numberOfLoops===42n&&a.minimumSelectedPerLoop===3333n});T("even geometry",()=>geometry([4,4,4],0).verified);T("odd geometry",()=>geometry([5,7,9],1).verified);T("mixed axes",()=>[0,1,2].every(i=>geometry([4,5,6],i).verified));T("cycle color wrap",()=>[4,5,6,7,8,9].every(L=>Array.from({length:L},(_,i)=>cycleColor(i,L)!==cycleColor((i+1)%L,L)).every(Boolean)));T("binary chi-square identity",()=>binaryAudit().chiProductExact);T("binary innovation bound",()=>binaryAudit().conditionalInnovationBound);T("scope flags",()=>!budget(beta,[[m,2n]],o).fullPhysicalGapCertified);T("validation",()=>[()=>budget(beta,[],o),()=>budget(beta,[[0n,1n]],o),()=>budget(beta,[[m,0n]],o),()=>budget(beta,[[m,1n]],z),()=>parallel(beta,[3n,4n,4n],0,o),()=>geometry([4,4,4],3)].every(f=>{try{f();return false}catch{return true}}));return {status:"PASS",passed:n}}

export {series,local,budget,parallel,geometry,binaryAudit,audit};
