// Exact directed BigInt interval and finite-field replay; see theory-string-125-explicit-bad17-unit.md.
function verify(){
const assert=(x,s)=>{if(!x)throw Error(s)};
const digits=200,S=10n**BigInt(digits), min=a=>a.reduce((x,y)=>x<y?x:y),max=a=>a.reduce((x,y)=>x>y?x:y);
function fl(a,b){if(b<0n)return fl(-a,-b);return a/b-(a<0n&&a%b!==0n?1n:0n)}
const ce=(a,b)=>-fl(-a,b);
function dec(x){let s=String(x),neg=s[0]==="-";if(neg)s=s.slice(1);let [a,b=""]=s.split(".");assert(b.length<=digits,"decimal precision");let v=BigInt(a||"0")*S+BigInt(b.padEnd(digits,"0")||"0");return neg?-v:v}
const R=x=>[dec(x),dec(x)],range=(a,b)=>[dec(a),dec(b)],zero=R(0),one=R(1),two=R(2);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
function mul(a,b){let v=a.flatMap(x=>b.map(y=>x*y));return [fl(min(v),S),ce(max(v),S)]}
function div(a,b){assert(b[0]>0n||b[1]<0n,"division interval includes zero");let l=[],h=[];for(let x of a)for(let y of b){l.push(fl(x*S,y));h.push(ce(x*S,y))}return [min(l),max(h)]}
function sq(a){let x=a[0]*a[0],y=a[1]*a[1];return [a[0]<=0n&&a[1]>=0n?0n:fl(x<y?x:y,S),ce(x>y?x:y,S)]}
function isqrt(x){assert(x>=0n,"sqrt negative");if(x<2n)return x;let z=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let y=(z+x/z)/2n;if(y>=z)return z;z=y}}
function sqrt(a){assert(a[0]>=0n,"sqrt interval negative");let l=isqrt(a[0]*S),h=isqrt(a[1]*S);return [l,h*h===a[1]*S?h:h+1n]}
function ab(a){return [a[0]>=0n?a[0]:a[1]<=0n?-a[1]:0n,max([a[1],-a[0]])]}
const gt=(a,b)=>a[0]>b[1],lt=(a,b)=>a[1]<b[0];
function logseries(x){const z=div(sub(x,one),add(x,one)),z2=sq(z);let t=z,s=zero;for(let k=0;k<120;k++){s=add(s,div(t,R(2*k+1)));t=mul(t,z2)}let err=div(mul(two,ab(t)),mul(R(241),sub(one,z2)));s=mul(two,s);return [s[0]-err[1],s[1]+err[1]]}
const log2=logseries(two);
function logpt(x){assert(x>0n,"log nonpositive");let a=[x,x],k=0;while(a[1]>2n*S){a=div(a,two);k++}while(a[0]<S){a=mul(a,two);k--}return add(logseries(a),mul(R(k),log2))}
function log(a){let l=logpt(a[0]),h=logpt(a[1]);return [l[0],h[1]]}
const C=(a,b=0)=>[R(a),R(b)],ca=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],cn=a=>[neg(a[0]),neg(a[1])],cs=(a,b)=>ca(a,cn(b)),cm=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))],cj=a=>[a[0],neg(a[1])];
function cd(a,b){let d=add(sq(b[0]),sq(b[1])),n=cm(a,cj(b));return [div(n[0],d),div(n[1],d)]}
const cab=a=>sqrt(add(sq(a[0]),sq(a[1])));
function cp(a,n){let b=C(1);for(let k=0;k<n;k++)b=cm(b,a);return b}
function choose(n,k){let v=1;for(let j=1;j<=k;j++)v=v*(n-j+1)/j;return v}
const xc=C("-2.253213344910243608372972810113534931592349739948185855789609737706243","-1.124661311029006634159906232546634616707867719279881976041302152605043");
const yc=C("2.641971029301814663836808455710593564160603896259340325962089064079441","-2.759760129440126698150107329764103971796595106649959365995424844019719");
const rr=R("0."+"0".repeat(54)+"1"),ry=R("0."+"0".repeat(49)+"1"),i=C(0,1);
const coeff=[C(1,4),C(0),C(-68,68),C(0),C(102,-68),C(0),C(-68,-68),C(0),C(17)];
const shift=Array.from({length:9},(_,l)=>{let v=C(0);for(let k=l;k<=8;k++)v=ca(v,cm(cm(coeff[k],C(choose(k,l))),cp(xc,k-l)));return v});
let rhs=cab(shift[0]),rp=rr;
for(let k=2;k<=8;k++){rp=mul(rp,rr);rhs=add(rhs,mul(cab(shift[k]),rp))}
assert(gt(mul(cab(shift[1]),rr),rhs),"x Rouche");
const enlarge=(a,r)=>[add(a[0],[-r[1],r[1]]),add(a[1],[-r[1],r[1]])],X=enlarge(xc,rr),Y=enlarge(yc,ry);
assert(gt(mul(mul(two,cab(yc)),ry),add(cab(cs(cp(yc,2),cs(cp(X,3),X))),sq(ry))),"y Rouche");
function pa(P,Q,dbl=false){if(!P)return Q;if(!Q)return P;let [x,y]=P,[X,Y]=Q;let m=dbl?cd(cs(cm(C(3),cp(x,2)),C(1)),cm(C(2),y)):cd(cs(Y,y),cs(X,x)),z=cs(cs(cp(m,2),x),X);return [z,cs(cm(m,cs(x,z)),y)]}
function seq(P){let a=[null,P,pa(P,P,true)];for(let j=3;j<=8;j++)a.push(pa(a[j-1],P));for(let j=9;j<=16;j++)a.push([a[17-j][0],cn(a[17-j][1])]);return a}
const ps=seq([X,Y]),qs=seq([cj(X),cj(Y)]),T=[i,C(1,-1)],m=cd(C(-2),C(1,-1));
const rt=sqrt(two);
function pow(a,n,m){let b=1;while(n){if(n%2)b=b*a%m;a=a*a%m;n=Math.floor(n/2)}return b}
const mod=(a,m)=>(a%m+m)%m;
let logs=Array.from({length:17},()=>zero),counts=Array(17).fill(0);
for(let a=1;a<17;a++)for(let b=1;b<17;b++){let R0=pa(ps[a],qs[b]);for(let e of [1,-1]){let r=e===1?rt:neg(rt),t=add(one,r),P=[[t,zero],[mul(r,t),zero]];let [x,y]=pa(R0,P),f=cs(cs(y,T[1]),cm(m,cs(x,T[0]))),z=mod(pow(a,9,17)*pow(b,8,17)*e,17);assert(cab(f)[0]>0n,"zero tangent");logs[z]=add(logs[z],log(cab(f)));counts[z]++}}
assert(counts.slice(1).every(x=>x===32),"fiber size");
const u=Array.from({length:16},(_,j)=>mul(two,sub(logs[pow(3,j,17)],logs[mod(-pow(3,j,17),17)])));
let M=Array.from({length:8},(_,j)=>Array.from({length:8},(_,k)=>u[(j+k)%16])),D=one;
for(let k=0;k<8;k++){let j=k;while(j<8&&ab(M[j][k])[0]===0n)j++;assert(j<8,"det pivot");if(j!==k){[M[k],M[j]]=[M[j],M[k]];D=neg(D)}D=mul(D,M[k][k]);for(let i=k+1;i<8;i++){let t=div(M[i][k],M[k][k]);for(let l=k+1;l<8;l++)M[i][l]=sub(M[i][l],mul(t,M[k][l]))}}
const reg=ab(D),A=range("56960142036.21202008331920021842","56960142036.21202008331920021934"),ratio=div(A,reg);
assert(gt(reg,zero)&&lt(reg,R("10000000000000000")),"regulator");
const B=R("2000000000000000000"),bden=R(160000);
assert(lt(div(mul(mul(R(128),R(24)),reg),R(27)),B),"index bound");
assert(lt(ab(sub(ratio,div(one,bden))),div(one,mul(bden,B))),"rational reconstruction");
const q=295937;
for(let j=2;j*j<=q;j++)assert(q%j!==0,"prime");
const md=x=>mod(x,q),inv=x=>{assert(md(x)!==0,"finite division zero");return pow(md(x),q-2,q)};
const i0=544,r0=71804,P=[35445,43149],Q=[42040,233507],on=P=>P&&md(P[1]*P[1]-md(P[0]*P[0])*P[0]+P[0])===0;
assert(md(i0*i0+1)===0&&md(r0*r0-2)===0&&on(P)&&on(Q),"field input");
function fa(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[X,Y]=Q;if(x===X&&md(y+Y)===0)return null;let m=x===X?md(md(3*x*x-1)*inv(2*y)):md(md(Y-y)*inv(X-x)),z=md(m*m-x-X);return [z,md(m*md(x-z)-y)]}
function fm(n,P){let R=null;while(n){if(n%2)R=fa(R,P);P=fa(P,P);n=Math.floor(n/2)}return R}
const im=P=>[md(-P[0]),md(i0*P[1])],eq=(P,Q)=>JSON.stringify(P)===JSON.stringify(Q);
assert(fm(17,P)===null&&fm(17,Q)===null&&eq(im(P),fm(13,P))&&eq(im(Q),fm(4,Q)),"CM torsion");
const t0=[i0,md(1-i0)],slope=md(-2*inv(1-i0)),v=Array(17).fill(1);
assert(on(t0)&&eq(fm(2,t0),[0,0]),"tangent point");
const pp=Array.from({length:17},(_,j)=>fm(j,P)),qq=Array.from({length:17},(_,j)=>fm(j,Q));
for(let a=1;a<17;a++)for(let b=1;b<17;b++){let R0=fa(pp[a],qq[b]);for(let e of [1,-1]){let r=md(e*r0),tp=[md(1+r),md(r*md(1+r))];assert(on(tp)&&eq(fm(2,tp),[1,0]),"4 torsion");let R=fa(R0,tp);assert(on(R),"sum on curve");let f=md(R[1]-t0[1]-slope*md(R[0]-t0[0]));assert(f!==0,"finite tangent zero");let z=mod(pow(a,9,17)*pow(b,8,17)*e,17);v[z]=md(v[z]*f)}}
assert(pow(3,q-1,q)===1&&pow(3,(q-1)/2,q)!==1&&pow(3,(q-1)/17,q)!==1&&q-1===1024*289,"generator");
let zz=pow(3,1024,q),lookup=new Map(Array.from({length:289},(_,j)=>[pow(zz,j,q),j])),dl=[];
for(let j=0;j<8;j++){let a=pow(3,j,17),unit=md(v[a]*inv(v[17-a])),z=lookup.get(pow(unit,1024,q));assert(z!==undefined,"log");dl.push(z)}
let r17=pow(3,17,289),four=Array.from({length:8},(_,j)=>{let z=pow(r17,2*j+1,289);assert(pow(z,8,289)===288,"root");return dl.reduce((s,a,k)=>mod(s+a*pow(z,k,289),289),0)});
assert(eq(four,[285,82,152,10,243,117,156,238]),"Fourier replay");
let product=four.reduce((a,b)=>a*b%289,1);assert(product===204&&product%17===0,"index valuation");
function fmt(x){let neg=x<0n;if(neg)x=-x;return (neg?"-":"")+(x/S).toString()+"."+(x%S).toString().padStart(digits,"0")}
return {status:"PASS",rootChecks:2,tangentValues:512,regulator:reg.map(fmt),ratio:ratio.map(fmt),rational:"1/160000",indexUpper:"2000000000000000000",q,finiteProducts:v.slice(1),logs:dl,fourier:four,determinantMod289:product,index17Upper:1,classNumber17Upper:1};
}
console.log(JSON.stringify(verify(),null,2));
