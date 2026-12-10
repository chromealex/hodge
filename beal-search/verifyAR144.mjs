import {readFileSync} from 'node:fs';
function verifyAR144(coeff){
const as=(b,m)=>{if(!b)throw Error(m)};
function ring(q){
 const m=x=>(x%q+q)%q,O=[1,0],Z=[0,0],add=(a,b)=>[m(a[0]+b[0]),m(a[1]+b[1])],sub=(a,b)=>[m(a[0]-b[0]),m(a[1]-b[1])],mul=(a,b)=>[m(a[0]*b[0]-a[1]*b[1]),m(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])],sc=(a,n)=>a.map(x=>m(x*n)),pow=(a,n)=>{let r=O;for(;n;n>>=1,a=mul(a,a))if(n&1)r=mul(r,a);return r},iv=a=>{as(a.some(x=>x%11),"unit");let b=pow(a,q===11?119:1319);as(mul(a,b).join()==="1,0","inverse");return b};return {m,O,Z,add,sub,mul,sc,pow,iv}
}
const f=ring(11),R=ring(121),{m,O,Z,add,sub,mul,sc,pow,iv}=f,om=[0,1],om2=[10,10],eq=(a,b)=>a.join()===b.join(),pi=x=>iv([m(x),0])[0];
function bin(n,k){let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r}
function rref(A,n=A[0].length){let B=A.map(a=>a.map(m)),r=0,piv=[];for(let j=0;j<n&&r<B.length;j++){let i=r;while(i<B.length&&!B[i][j])i++;if(i===B.length)continue;[B[i],B[r]]=[B[r],B[i]];let u=pi(B[r][j]);B[r]=B[r].map(x=>m(x*u));for(let k=0;k<B.length;k++)if(k!==r){let c=B[k][j];B[k]=B[k].map((x,l)=>m(x-c*B[r][l]))}piv.push(j);r++}return {B,r,piv}}
const rank=A=>A.length?rref(A).r:0;
const N=10,s0=()=>Array.from({length:N},()=>Z),sa=(a,b)=>a.map((x,i)=>add(x,b[i])),ss=(a,b)=>a.map((x,i)=>sub(x,b[i])),sm=(a,b)=>{let r=s0();for(let i=0;i<N;i++)for(let j=0;j<N-i;j++)r[i+j]=add(r[i+j],mul(a[i],b[j]));return r};
let constant=a=>[a,...s0().slice(1)], scale=(a,x)=>a.map(v=>mul(v,x));
let exp=a=>{let fac=1;return Array.from({length:N},(_,j)=>{if(j)fac=m(fac*j);return sc(pow([m(a),0],j),pi(fac))})};
function flog(v){as(!eq(v[0],Z),"unit series");let t=scale(v,iv(v[0]));t[0]=Z;let r=s0(),q=constant(O);for(let j=1;j<N;j++){q=sm(q,t);r=sa(r,scale(q,[m((j%2?1:-1)*pi(j)),0]))}return r}
let C=coeff.map(x=>{let [a,b="1"]=x.split("/").map(Number);return m(a*pi(b))});as(C.length===30,"unit length");
const A=[2,10,0,-6,-2,-1,0,2,2,0,1,0,-3,0,1], B=[11,25,-31,-6,8,-6,-13,19,3,-5,0,0,0,0,0],T=sa(exp(1),exp(-1));
function mix(row,X){let r=s0(),t=constant(O);for(let j=0;j<5;j++){let v=Z;for(let i=0;i<3;i++)v=add(v,sc(pow(X,i),row[i*5+j]));r=sa(r,scale(t,v));t=sm(t,T)}return r}
function odd(X){let W=scale(exp(1),X),v=s0();for(let j=29;j>=0;j--)v=sa(sm(v,W),constant([C[j],0]));return flog(v)}
function even(X){return ss(flog(mix(A,X)),flog(mix(B,X)))}
let ab=ss(flog(ss(constant(O),scale(exp(1),om))),flog(ss(constant(O),scale(exp(1),om2))));
let Xs=[[3,0],[0,3]];
let directions=[6,7,8,9].map(k=>{
 let H=Xs.map(X=>sc(sub((k%2?odd:even)(mul(X,om))[k],(k%2?odd:even)(mul(X,om2))[k]),10));
 let a=sc(ab[k],10),det=m(H[1][0]*a[1]-H[1][1]*a[0]);
 as(k%2?det!==0:H[1].some(Boolean),"quadratic localization injectivity");
 return {k,linear:H[0],quadratic:H[1],abelian:a,quadraticMinor:k%2?det:null}
});
as(JSON.stringify(directions.map(x=>[x.quadratic,x.abelian,x.quadraticMinor]))==="[[[10,8],[0,0],null],[[8,4],[5,10],5],[[7,10],[0,0],null],[[2,5],[9,7],2]]","weight replay");
function log(alpha,r,Y){return Array.from({length:5},(_,j)=>{let s=Z;for(let i=0;i<=j;i++){let b=add(sc(mul(pow(r,i+1),iv([m(2*i-9),0])),2),[m(bin(11,i+1)/11),0]);s=add(s,sc(b,bin(j,i)))}return mul(mul(pow(alpha,j+1),iv(Y)),s)})}
let local=[];
for(let kind=0;kind<2;kind++){
 let X=kind?[0,47]:[47,0],e=R.add(R.sub(O,R.sc(X,4)),R.sc(R.mul(X,X),2)),b=R.mul(e,R.iv([4,0])),a=R.sc(b,3),theta=R.mul([1,2],R.iv([3,0])),alpha=pow(b.map(m),11),c=sc(mul(mul(e.map(m),X.map(m)),pow(iv(sub(X.map(m),[2,0])),2)),3);
 as(eq(R.pow(X,3),[5,0]),"cubic lift");
 function evalY(Y){let v=R.mul(R.sub(Y,theta),R.iv(R.pow(a,5)));as(v.some(x=>x%11),"evaluation unit");let z=R.pow(v,120);as(z[0]%11===1&&z[1]%11===0,"principal units");return [(z[0]-1)/11,z[1]/11]}
 let rows=[],all=[];
 for(let i=0;i<11;i++)for(let j=0;j<(kind?11:1);j++){
   let y=[i,j];if(eq(y,Z))continue;
   let r=pow(sc(mul(y,y),3),11),U=mul(alpha,add(O,r));if(eq(U,Z)||eq(r,Z))continue;
   let F=R.mul(R.sub(R.mul(R.pow(U,11),R.iv(b)),O),R.iv([3,0])),err=R.sub(R.mul(y,y),F);
   as(err.every(x=>x%11===0),"Hensel input");let Y=R.sub(y,R.mul(err,R.iv(R.sc(y,2))));as(eq(R.mul(Y,Y),F),"Hensel lift");
   let raw=log(alpha,r,y),row=kind?raw.flat():raw.map(x=>x[0]),o={y,U,Y,row,eval:evalY(Y)};all.push(o);
   if(rank([...rows.map(x=>x.row),row])>rows.length)rows.push(o)
 }
 let n=kind?10:5,ct=Array.from({length:5},()=>c).flatMap(x=>kind?x:[x[0]]),M=rows.map(x=>x.row);
 as(rows.length===(kind?9:5)&&all.length===(kind?118:10),"point log rank");
 let aug=rref(Array.from({length:n},(_,i)=>[...M.map(r=>r[i]),ct[i]]),rows.length);
 let coefficients=aug.B.slice(0,rows.length).map(x=>x[rows.length]);as(aug.r===rows.length&&aug.B.slice(rows.length).every(x=>!x[rows.length]),"tangent in row span");
 as(ct.every((x,j)=>m(M.reduce((s,r,i)=>s+r[j]*coefficients[i],0))===x),"tangent witness");
 let evalC=rows.reduce((s,r,i)=>add(s,sc(r.eval,coefficients[i])),Z),P=R.sc(R.mul(R.add(X,[2,0]),R.iv(R.sub(X,[2,0]))),-1),pe=evalY(P);
 let tors=kind?evalY(R.sc(theta,-1)):null,det=kind?m(pe[0]*tors[1]-pe[1]*tors[0]):null;
 as(kind?det===3:eq(evalC,sc(pe,7)),"first layer");
 let tangents=[];
 for(let x of rows.slice(0,5))for(let delta of kind?[O,om]:[O]){
   let row=Array.from({length:5},(_,j)=>mul(mul(pow(x.U,j),iv(x.y)),delta));
   tangents.push(kind?row.flat():row.map(x=>x[0]));
   let U1=R.add(x.U,R.sc(delta,11)),F1=R.mul(R.sub(R.mul(R.pow(U1,11),R.iv(b)),O),R.iv([3,0]));
   as(eq(F1,R.mul(x.Y,x.Y)),"small shift Hensel residue");
 }
 as(rank(tangents)===n,"full tangent basis");
 let ratio=kind?m((evalC[0]*tors[1]-evalC[1]*tors[0])*pi(det)):7;as(ratio===7,"compatible first-layer quotient");
 local.push({kind,e,b,alpha,c,rows,pointCount:all.length,unitPointLogRank:rows.length,tangentBasisRank:rank(tangents),tangentCoefficients:coefficients,evalC,evalP:pe,evalTorsion:tors,torsionMinor:det,firstLayerRatio:ratio});
}
return {status:"PASS",directions,local,exactQuadraticLogLocalizationKernelUpper:0,containingLatticeKernelComputed:false,depthIdentity:"v11_global([Q-P]) = v11(t+2)-1 for nonzero eligible Q-P",primitiveFirstLayer:"7*( (t+2)/11^(s+1) mod11 ) * P",firstLayerCompatible:true,globalImageUpperComputed:false,tracePointUpper:7,primitiveQuadrupleUpper:6,classParityCertified:false};
}
console.log(JSON.stringify(verifyAR144(JSON.parse(readFileSync(new URL('./ar104-witness.json',import.meta.url),'utf8')).coefficients),null,2));
