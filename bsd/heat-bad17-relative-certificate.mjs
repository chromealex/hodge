// Relative unit certificate verifier (eight norm-one units). Run with a JSON certificate, or --selftest.
import {readFileSync} from 'node:fs';
function unitVerifier(){
 const S=10n**90n, B=n=>BigInt(n),z=n=>[B(n)*S,B(n)*S];
 const check=(v,m)=>{if(!v)throw Error(m)};
 const min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);
 function fl(a,b){if(b<0n){a=-a;b=-b}return a>=0n?a/b:-((-a+b-1n)/b)}
 const ce=(a,b)=>-fl(-a,b),add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
 function mul(a,b){let v=a.flatMap(x=>b.map(y=>x*y));return [fl(min(v),S),ce(max(v),S)]}
 function div(a,b){check(b[0]>0n||b[1]<0n,"division by interval containing zero");let v=a.flatMap(x=>b.map(y=>[x*S,y]));return [min(v.map(([x,y])=>fl(x,y))),max(v.map(([x,y])=>ce(x,y)))]}
 const abs=a=>a[0]>=0n?a:a[1]<=0n?neg(a):[0n,max([-a[0],a[1]])],sq=a=>mul(abs(a),abs(a)),scale=(a,n)=>mul(a,z(n));
 const widen=(a,b)=>[a[0]-b[1],a[1]+b[1]];
 function parse(s){s=String(s).replace(/\s/g,"");let m=/^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/.exec(s);check(m&&(m[2]||m[3]),"invalid decimal");let a=B((m[2]||"0")+(m[3]||""));if(m[1]==="-")a=-a;let e=90+Number(m[4]||0)-(m[3]||"").length;check(Number.isSafeInteger(e)&&Math.abs(e)<10000,"decimal exponent");return e>=0?[a*10n**B(e),a*10n**B(e)]:[fl(a,10n**B(-e)),ce(a,10n**B(-e))]}
 function logSeries(a){let x=div(sub(a,z(1)),add(a,z(1))),x2=sq(x),t=x,u=z(0);for(let j=0;j<100;j++){u=add(u,div(t,z(2*j+1)));t=mul(t,x2)}return widen(scale(u,2),div(scale(abs(t),2),scale(sub(z(1),x2),201)))}
 const ln2=logSeries(z(2));
 function logpt(v){check(v>0n,"log nonpositive");let a=[v,v],k=0;while(a[0]<S){a=scale(a,2);k--}while(a[1]>2n*S){a=div(a,z(2));k++}return add(logSeries(a),scale(ln2,k))}
 const ln=a=>[logpt(a[0])[0],logpt(a[1])[1]],ca=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],cm=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))],ci=n=>[z(n),z(0)],cb=a=>add(abs(a[0]),abs(a[1]));
 function taylor(a,c){let v=[ci(a.at(-1))];for(let j=a.length-2;j>=0;j--){let w=Array.from({length:v.length+1},()=>ci(0));for(let k=0;k<v.length;k++){w[k]=ca(w[k],cm(v[k],c));w[k+1]=ca(w[k+1],v[k])}w[0]=ca(w[0],ci(a[j]));v=w}return v}
 function roots(q,centers,radius){const r=parse(radius);check(r[0]===r[1]&&r[0]>0n,"radius");check(centers.length*2===q.length-1,"need all upper-half-plane roots");const cs=centers.map(([a,b])=>[parse(a),parse(b)].map(v=>[v[0],v[0]]));for(const c of cs)check(c[1][0]>r[1],"disk touches real axis");for(let i=0;i<cs.length;i++)for(let j=0;j<i;j++){check(max([abs(sub(cs[i][0],cs[j][0]))[0],abs(sub(cs[i][1],cs[j][1]))[0]])>2n*r[1],"overlapping disks")}
 for(const c of cs){let a=taylor(q,c),err=cb(a[0]),p=mul(r,r);for(let j=2;j<a.length;j++){err=add(err,mul(cb(a[j]),p));p=mul(p,r)}const der=max([abs(a[1][0])[0],abs(a[1][1])[0]]);check(mul([der,der],r)[0]>err[1],"Rouche inequality failed")}return {cs,r,count:cs.length*2}}
 function ring(q){let n=q.length-1;check(q[n]===1n,"monic field model");const trim=a=>{while(a.length&&a.at(-1)===0n)a.pop();return a};function reduce(a){a=a.slice();for(let i=a.length-1;i>=n;i--){let c=a[i];for(let j=0;j<n;j++)a[i-n+j]-=c*q[j];a.pop()}return trim(a)}
 function mult(a,b){if(!a.length||!b.length)return [];let v=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)v[i+j]+=a[i]*b[j];return reduce(v)}
 function plus(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)))}
 function evalMap(p,a,d){check(d>0n,"positive denominator");let v=[p.at(-1)],dd=1n;for(let j=p.length-2;j>=0;j--){dd*=d;v=plus(mult(v,a),[p[j]*dd])}return v.length===0}
 const tr=[B(n)];for(let k=1;k<n;k++){let a=B(k)*q[n-k];for(let j=1;j<k;j++)a+=q[n-j]*tr[k-j];tr.push(-a)}
 function unit(a,d){check(d>0n,"positive unit denominator");a=reduce(a);let v=[1n],traces=[B(n)],coeff=[1n];for(let k=1;k<=n;k++){v=mult(v,a);traces.push(v.reduce((s,x,i)=>s+x*tr[i],0n));let s=0n;for(let i=1;i<=k;i++)s+=coeff[k-i]*traces[i];check(s%B(k)===0n,"Newton identity");coeff.push(-s/B(k));check(coeff[k]%(d**B(k))===0n,"not algebraic integer")}check(coeff[n]===d**B(n)||coeff[n]===-(d**B(n)),"not a unit");return {a,d}}
 function evalNum(p,a,d){check(d>0n,"positive denominator");let v=[p.at(-1)],dd=1n;for(let j=p.length-2;j>=0;j--){dd*=d;v=plus(mult(v,a),[p[j]*dd])}return {a:v,d:dd}}
 function sigmaMap(image,sigma){let b=evalNum(image.a,sigma.a,sigma.d);return plus(b.a.map(x=>x*image.d),image.a.map(x=>x*b.d)).length===0}
 function normOne(u,sigma){let v=evalNum(u.a,sigma.a,sigma.d),w=mult(u.a,v.a);return w.length===1&&w[0]===u.d*u.d*v.d}
 return {evalMap,unit,sigmaMap,normOne}}
 function det(A){let n=A.length,D=z(1);A=A.map(x=>x.map(y=>y.slice()));for(let k=0;k<n;k++){let i=k;for(let j=k+1;j<n;j++)if(abs(A[j][k])[0]>abs(A[i][k])[0])i=j;check(abs(A[i][k])[0]>0n,"regulator pivot uncertain");if(i!==k){[A[i],A[k]]=[A[k],A[i]];D=neg(D)}let p=A[k][k];D=mul(D,p);for(let j=k+1;j<n;j++){let f=div(A[j][k],p);for(let l=k+1;l<n;l++)A[j][l]=sub(A[j][l],mul(f,A[k][l]))}}return abs(D)}
 function regulator(U,rootData){const {cs,r}=rootData;check(U.length===cs.length-1,"unit rank");let A=cs.slice(0,-1).map(c=>U.map(({a,d})=>{let t=taylor(a,c),err=z(0),rp=r;for(let j=1;j<t.length;j++){err=add(err,mul(cb(t[j]),rp));rp=mul(rp,r)}let w=t[0].map(x=>div(widen(x,err),z(d)));return ln(add(sq(w[0]),sq(w[1])))}));let R=det(A);check(R[0]>0n,"not independent");return R}
 const md=(a,m)=>(a%m+m)%m;
 function pow(a,e,m){let r=1;a=md(a,m);while(e){if(e%2)r=r*a%m;a=a*a%m;e=Math.floor(e/2)}return r}
 function factors(n){let out=[];for(let d=2;d*d<=n;d++)if(n%d===0){out.push(d);while(n%d===0)n/=d}if(n>1)out.push(n);return out}
 const prime=n=>n>1&&factors(n).length===1&&factors(n)[0]===n;
 function rank289(A,n){A=A.map(x=>x.slice().map(v=>md(v,289)));let k=0;while(k<n){let i0=-1,j0=-1;for(let i=k;i<A.length&&i0<0;i++)for(let j=k;j<n;j++)if(A[i][j]%17){i0=i;j0=j;break}if(i0<0)break;[A[k],A[i0]]=[A[i0],A[k]];for(let r of A)[r[k],r[j0]]=[r[j0],r[k]];const inv=pow(A[k][k],271,289);check(A[k][k]*inv%289===1,"mod289 inverse");for(let i=k+1;i<A.length;i++){let f=A[i][k]*inv%289;for(let j=k;j<n;j++)A[i][j]=md(A[i][j]-f*A[k][j],289)}k++}return {rank17:k,indexValuationUpper:k===n?0:k===n-1&&A.slice(k).some(row=>row.slice(k).some(v=>v!==0))?1:null}}
 function residue(q,U,limit=100000){check(limit<=1000000&&limit>=1,"prime search limit");let rows=[],primes=[];const m=(a,l)=>Number((a%B(l)+B(l))%B(l));for(let l=1157;l<=limit;l+=1156){if(!prime(l)||U.some(u=>u.d%B(l)===0n))continue;let f=q.map(x=>m(x,l)),df=f.slice(1).map((v,i)=>v*(i+1)%l),ev=(a,x)=>{let r=0;for(let j=a.length-1;j>=0;j--)r=(r*x+a[j])%l;return r};let fs=factors(l-1),g=2;while(fs.some(d=>pow(g,(l-1)/d,l)===1))g++;let h=pow(g,(l-1)/289,l),log=new Map(),x=1;for(let j=0;j<289;j++){check(!log.has(x),"residue root order");log.set(x,j);x=x*h%l}let us=U.map(u=>({a:u.a.map(x=>m(x,l)),inv:pow(m(u.d,l),l-2,l)})),count=0;for(let x=0;x<l;x++)if(ev(f,x)===0&&ev(df,x)!==0){const r=us.map(u=>{let y=ev(u.a,x)*u.inv%l;check(y!==0,"unit reduced to zero");let j=log.get(pow(y,(l-1)/289,l));check(j!==undefined,"residue logarithm");return j});rows.push(r);count++}if(count)primes.push({l,rows:count});let out=rank289(rows,U.length);if(out.indexValuationUpper===0)return {...out,primes,rows:rows.length}}return {...rank289(rows,U.length),primes,rows:rows.length}}
 const display=x=>{let sign=x<0n?"-":"";if(x<0n)x=-x;return sign+(x/S)+"."+String(x%S).padStart(90,"0")};
 function original(){let P=Array(33).fill(0n),a=["100730577372769286495595150289748741790124258798147466506715267072","2086593255782495878014789937829877188339145893236959084544","2493423186961220721170764846670371823739053396721664","-836882422329638719459193274758875665047486464","97996066910912497106024728762971979776","-337097979109141938133392719872","389793743143812844544","40164914816","1"];a.forEach((v,i)=>P[4*i]=B(v));return P}
 function evalDisk(u,c,r){let t=taylor(u.a,c),err=z(0),rp=r;for(let j=1;j<t.length;j++){err=add(err,mul(cb(t[j]),rp));rp=mul(rp,r)}return t[0].map(x=>div(widen(x,err),z(u.d)))}
 function pairing(sigma,rootData){const {cs,r}=rootData,pairs=[];
 for(let i=0;i<cs.length;i++){let w=evalDisk(sigma,cs[i],r),matches=[];for(let j=0;j<cs.length;j++)for(let sign of [1,-1]){let c=[cs[j][0],scale(cs[j][1],sign)];if(c.every((x,k)=>w[k][0]<=x[1]+r[1]&&w[k][1]>=x[0]-r[1]))matches.push(j)}check(matches.length===1,"sigma root identification uncertain");pairs.push(matches[0])}
 check(pairs.every((j,i)=>j!==i&&pairs[j]===i),"not fixed-point-free involution on complex places");
 return pairs}
 function relativeRegulator(U,rootData,pairs){let {cs,r}=rootData;check(U.length*2===cs.length,"relative unit rank");let A=cs.filter((c,i)=>i<pairs[i]).map(c=>U.map(u=>{let w=evalDisk(u,c,r);return ln(add(sq(w[0]),sq(w[1])))}));let R=det(A);check(R[0]>0n,"relative units not independent");return R}
 const ab=n=>n<0n?-n:n;
 function gcd(a,b){while(b)[a,b]=[b,a%b];return ab(a)}
 function rational(ratio,Umax,supplied){check(Umax>=1n&&ratio[0]>0n,"rational domain");
 function validate(a,b){if(a<=0n||b<=0n)return null;let g=gcd(a,b);a/=g;b/=g;if(b>Umax)return null;if(max(ratio.map(x=>ab(x*b-a*S)))*Umax>=S)return null;return {a,b}}
 if(supplied)return validate(B(supplied.a),B(supplied.b));
 let a=ratio[0]+ratio[1],b=2n*S,p0=0n,p1=1n,q0=1n,q1=0n;
 while(b){let k=a/b,p=k*p1+p0,q=k*q1+q0;if(q>Umax)break;let hit=validate(p,q);if(hit)return hit;[p0,p1]=[p1,p];[q0,q1]=[q1,q];[a,b]=[b,a%b]}return null}
 function val17(n){let a=0;check(n>0n,"valuation domain");while(n%17n===0n){n/=17n;a++}return a}
 function full(data){const integer=x=>{check(typeof x==="string"&&/^-?\d+$/.test(x),"integer string required");return B(x)},element=x=>({a:x.a.map(integer),d:integer(x.d)});
 const q=data.q.map(integer),P=original(),r=ring(q),image=element(data.image),sigma=element(data.sigma);check(q.length===33,"wrong field degree");
 check(r.evalMap(P,image.a,image.d),"wrong field isomorphism");check(r.evalMap(q,sigma.a,sigma.d)&&r.sigmaMap(image,sigma),"wrong relative involution");
 const rootData=roots(q,data.roots,data.radius||"1e-40"),pairs=pairing(sigma,rootData);
 const U=data.units.map(x=>{const u=element(x),v=r.unit(u.a,u.d);check(r.normOne(v,sigma),"unit relative norm not one");return v});check(U.length===8,"need eight norm-one units");
 const R=relativeRegulator(U,rootData,pairs),res=residue(q,U,data.limit||100000);
 const rel=[parse("56960142036.21202008331920021842")[0],parse("56960142036.21202008331920021934")[1]],ratio=div(rel,R);
 const Umax=ce(R[1]*128n*24n,27n*S),f=rational(ratio,Umax,data.ratio);
 let valUpper=f&&res.indexValuationUpper!==null?val17(f.a)-val17(f.b)+res.indexValuationUpper:null;
 return {status:valUpper!==null&&valUpper>=1&&valUpper<=2?"CERTIFIED_BAD17_USING_RELATIVE_UNITS_AND_INHERITED_DESCENT":"INCONCLUSIVE",roots:rootData.count,units:U.length,pairs,relativeRegulator:R.map(display),ratio:ratio.map(display),indexBound:Umax.toString(),rational:f?{a:f.a.toString(),b:f.b.toString()}:null,classNumber17ValuationUpper:valUpper,residue:res}}
 function selftest(){let P=original(),pairs=[["8.0526798122977316594971836281639634398295055343468562102644","52.2390724997545525617560414657428654770254980281084922493437"],["20.0645312115652426517627655113532380979323614068066585709784","146.1835139745344059001662226210051049478397655485551665317398"],["22.4584672431737116879237687846692756512234521344121070534341","39.2138384269772993354425528920342626116181106779677988133374"],["39.2138384269772993354425528920342626116181106779677988133374","22.4584672431737116879237687846692756512234521344121070534341"],["52.2390724997545525617560414657428654770254980281084922493437","8.0526798122977316594971836281639634398295055343468562102644"],["146.1835139745344059001662226210051049478397655485551665317398","20.0645312115652426517627655113532380979323614068066585709784"],["261.8885016503746861362953995620520000685471849762136566213412","273.5644854533161139405943760094071929906543384467304506749961"],["273.5644854533161139405943760094071929906543384467304506749961","261.8885016503746861362953995620520000685471849762136566213412"]];const actual=roots(P,pairs.flatMap(([a,b])=>[[a,b],["-"+a,b]]),"1e-40");check(ring(P).evalMap(P,[0n,1n],1n),"identity field map");let q=[1n,1n,1n,1n,1n],R=roots(q,[["0.30901699437494742410229341718281905886015458990288143106772431135","0.95105651629515357211643933337938214340569863412575022244730564443"],["-0.80901699437494742410229341718281905886015458990288143106772431135","0.58778525229247312916870595463907276859765243764314599107227248076"]],"1e-40");let U=[ring(q).unit([1n,1n],1n)],reg=regulator(U,R);check(reg[0]>parse("0.9624236501192")[1]&&reg[1]<parse("0.9624236501193")[0],"cyclotomic regulator");const synthetic=[rank289([[1,0],[0,1]],2),rank289([[1,0],[0,17]],2),rank289([[1,0],[0,0]],2)];check(synthetic[0].indexValuationUpper===0&&synthetic[1].indexValuationUpper===1&&synthetic[2].indexValuationUpper===null,"saturation tests");let failed=false;try{ring(q).unit([2n],1n)}catch(e){failed=true}check(failed,"reject nonunit");const sigma={a:[0n,-1n],d:1n},pr=ring(P);
check(pr.evalMap(P,sigma.a,sigma.d)&&pr.sigmaMap({a:[0n,1n],d:1n},sigma),"actual involution");
let pairsActual=pairing(sigma,actual);
const q8=[1n,0n,0n,0n,1n],q8r=ring(q8),r8=roots(q8,[["0.70710678118654752440084436210484903928483593768847403658833986899","0.70710678118654752440084436210484903928483593768847403658833986899"],["-0.70710678118654752440084436210484903928483593768847403658833986899","0.70710678118654752440084436210484903928483593768847403658833986899"]],"1e-40");
const v8=q8r.unit([3n,2n,0n,-2n],1n);
check(q8r.normOne(v8,sigma),"norm one witness");
check(!q8r.normOne(q8r.unit([1n,1n,0n,-1n],1n),sigma),"reject relative norm -1");
const rel8=relativeRegulator([v8],r8,pairing(sigma,r8));
check(rel8[0]>parse("3.52549434807")[0]&&rel8[1]<parse("3.52549434809")[1],"relative regulator");
const ra=rational(div(z(68),z(3)),1000n),rb=rational([parse("22.6")[0],parse("22.7")[1]],1000n,{a:"68",b:"3"});
check(ra&&ra.a===68n&&ra.b===3n&&rb===null&&val17(ra.a)===1,"rational separation");
return {status:"PASS_RELATIVE_SELFTEST",actualFieldRootsCertified:actual.count,actualInvolutionPairs:pairsActual,auxiliaryCyclotomicRegulator:reg.map(display),auxiliaryRelativeRegulator:rel8.map(display),synthetic}}
 return {full,selftest};
}
const v=unitVerifier();
const arg=process.argv[2];
if(!arg) throw Error('Provide --selftest or the JSON certificate path');
console.log(JSON.stringify(arg==='--selftest'?v.selftest():v.full(JSON.parse(readFileSync(arg,'utf8'))),null,2));
