// Stage 184: exact modular coefficient identities and witness sequences.
// This does not certify a complex special-value relation or its arithmetic transfer.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
let checks=0;const test=(b,m)=>{ck(b,m);checks++};
const mod=(x,m)=>(x%m+m)%m;
const pow=(x,n,m)=>{let r=1n;x=mod(x,m);while(n){if(n%2n)r=r*x%m;x=x*x%m;n/=2n}return r};
const split=(x,p)=>{let v=0;while(x%p===0n){x/=p;v++}return [v,x]};
function coeffs(p,lambda,j,N,M){
 const P=BigInt(p),a=[1n];let v=0,u=1n;
 for(let n=1;n<=N;n++){
 const [vn,un]=split(BigInt(j+6*n-5),P);v+=lambda+5*vn;
 u=u*pow(un,5n,M)%M;
 for(let k=0;k<5;k++){const [vd,ud]=split(BigInt(j+6*n-k),P);v-=vd;u=u*pow(ud,BigInt(Number(M)-Number(M/P)-1),M)%M}
 test(v>=0,"scaled coefficient integral");
 a.push(v>=Math.round(Math.log(Number(M))/Math.log(p))?0n:mod(u*P**BigInt(v),M));
 }
 return a;
}
const wedge=(a,b,n,d,M)=>{
 let out=Array(d).fill(0n);
 for(let k=0;k<=n;k++){let l=n-k,x=a[k]*b[l];out[l%d]=mod(out[l%d]+x,M);out[k%d]=mod(out[k%d]-x,M)}
 return out;
};
const canonical=(a,M)=>a.slice(0,-1).map(x=>mod(x-a.at(-1),M));
const iszero=a=>a.every(x=>x===0n);
const vmin=(a,p,m)=>{let v=m;for(let x of a)if(x!==0n)v=Math.min(v,split(x,BigInt(p))[0]);return v};
const data=[];
{
 const p=2,M=4n,d=101,N=341;
 const [H0,H2,H4]=[0,2,4].map(j=>coeffs(p,6,j,N,M));
 for(let n=1;n<=N;n++)test(H0[n]===0n,"H0 mod4");
 const witnesses=[];
 for(let k=1;k<=5;k++){
 const n=(2**(2*k+1)-2)/6;
 if(n>d&&n>N)break;
 if(n%d===0)continue;
 const B=wedge(H0,H4,n,d,M), D=Array(d).fill(0n);
 for(let a=0;a<=n;a++){let b=n-a,x=H2[a]*H2[b];for(const [e,s] of [[0,1],[a,-1],[b,-1],[n,1]])D[e%d]=mod(D[e%d]+BigInt(s)*x,M)}
 test(vmin(canonical(B,M),p,2)===1,"binary B0 exact valuation");
 test(iszero(canonical(D,M)),"binary D square zero mod4");
 witnesses.push(n)
 }
 data.push({p,witnesses})
}
{
 const p=3,M=27n,d=5,N=729;
 const [H0,H1,H3,H4]=[0,1,3,4].map(j=>coeffs(p,3,j,N,M));
 for(let n=1;n<=N;n++){
 test(mod(H0[n]-H1[n]-6n*BigInt(n)*H0[n],M)===0n,"H0-H1 mod27");
 test(mod(H4[n]-4n*H3[n],9n)===0n,"H4-4H3 positive mod9");
 }
 const witnesses=[];
 for(let k=1;k<=6;k++){
 let n=3**k,m=(n+1)/2,l=(n-1)/2;
 const b0=wedge(H0,H4,n,d,M),b1=wedge(H1,H3,n,d,M);
 const B=b0.map((v,i)=>mod(v-4n*b1[i],M));
 const expected=Array(d).fill(0n);
 const unit=mod(4n*(H0[m]-H1[m])*H3[l],M);
 expected[l%d]=mod(unit,M);expected[m%d]=mod(-unit,M);
 test(B.every((v,i)=>v===expected[i]),"ternary exact surviving cross term");
 test(vmin(canonical(B,M),p,3)===2,"ternary valuation");
 test(iszero(canonical(b1,3n)),"ternary B1 mod3 zero");
 witnesses.push({n,unit:String(unit)})
 }
 data.push({p,witnesses})
}
return {status:"PASS",checks,data}
}
console.log(JSON.stringify(audit(),null,2));
