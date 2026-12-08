// Stage 150: normalized Bezout operators in the integer-valued binomial basis.
// This does not certify smallness after integer normalization or special-value independence.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);ck(b!==0n,"denominator");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
const plus=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],mul=([a,b],[c,d])=>Q(a*c,b*d),div=(a,[c,d])=>mul(a,Q(d,c));
const zero=()=>Q(0),Z=n=>Array.from({length:n},zero);
const trim=a=>{a=a.slice();while(a.length&&!a.at(-1)[0])a.pop();return a};
const pa=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>plus(a[i]||zero(),b[i]||zero())));
const pn=a=>a.map(neg),pm=(a,b)=>{if(!a.length||!b.length)return[];let c=Z(a.length+b.length-1);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=plus(c[i+j],mul(a[i],b[j]));return trim(c)};
const pp=(a,n)=>{let r=[Q(1)];while(n--)r=pm(r,a);return r};
function pd(a,b){a=trim(a);b=trim(b);ck(b.length,"poly division");let q=Z(Math.max(0,a.length-b.length+1));while(a.length>=b.length){let k=a.length-b.length,c=div(a.at(-1),b.at(-1));q[k]=c;let t=[...Z(k),...b.map(v=>mul(c,v))];a=pa(a,pn(t))}return [trim(q),a]}
function inverse(a,b){let r=b,s=a,t=[],u=[Q(1)];while(s.length){let [q,z]=pd(r,s);[r,s]=[s,z];[t,u]=[u,pa(t,pn(pm(q,u)))]}ck(r.length===1,"coprime");return pd(t.map(v=>div(v,r[0])),b)[1]}
const choose=(n,k)=>{if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n+1-i)/BigInt(i);return a};
const E=a=>Array.from({length:5},(_,i)=>i===0?Q(a):zero());
const ea=(a,b)=>a.map((v,i)=>plus(v,b[i])),em=(a,b)=>Array.from({length:5},(_,i)=>Array.from({length:i+1},(_,j)=>mul(a[j],b[i-j])).reduce(plus,zero()));
function ei(a){ck(a[0][0],"unit");let b=E(0);b[0]=div(Q(1),a[0]);for(let i=1;i<=4;i++)b[i]=neg(div(Array.from({length:i},(_,j)=>mul(a[i-j],b[j])).reduce(plus,zero()),a[0]));return b}
function lin(a,b){let r=E(0);r[0]=a;r[1]=b;return r}
function evalShift(p,k){let r=E(0),z=lin(Q(k),Q(-1));for(let i=p.length-1;i>=0;i--)r=ea(em(r,z),[p[i],...Z(4)]);return r}
const same=(a,b)=>a.every((v,i)=>plus(v,neg(b[i]))[0]===0n);
function betaMoment(l,k){let r=E(1);for(let i=0;i<k;i++)r=em(r,em(lin(Q(6*i+l,6),Q(-1)),ei(lin(Q(i+1),Q(-1)))));return r}
function moment(k){let r=E(1);for(let l=1;l<=5;l++)r=em(r,betaMoment(l,k));return r}
function binomLin(a,b,k){let r=E(1);for(let i=0;i<k;i++)r=em(r,lin(div(plus(a,Q(-i)),Q(i+1)),div(b,Q(i+1))));return r}
let rows=[];
for(let n=1;n<=3;n++){
 let A=[Q(1)],D=[Q(1)],P=[Q(1)];
 for(let i=0;i<n;i++){for(let l=1;l<=5;l++)A=pm(A,[Q(6*i+l,6),Q(1)]);D=pm(D,pp([Q(i+1),Q(1)],5));P=pm(P,pp([Q(-i),Q(1)],5))}
 let inv=inverse(A,D),U=[],V=[],checks=0;
 for(let j=0;j<=4;j++){
  const p=trim(P.slice(j).map((v,k)=>mul(v,Q(choose(k+j,j)))));
  const u=pd(pm(p,inv),D)[1], [v,r]=pd(pa(p,pn(pm(u,A))),D);ck(!r.length,"Bezout exact");U.push(u);V.push(v);checks++;
 }
 const evalSeries=(p,k)=>p.reduce((r,f,j)=>{let v=evalShift(f,k);return ea(r,[...Z(j),...v.slice(0,5-j)])},E(0));
 let Cstar=Q(1);for(let l=1;l<=5;l++)for(let i=0;i<n;i++)Cstar=mul(Cstar,Q(6*i+6-l,6*(i+1)));
 const lcm=(a,b)=>a/gcd(a,b)*b;
 const d=m=>{let r=1n;for(let i=1n;i<=BigInt(m);i++)r=lcm(r,i);return r};
 const fact=m=>{let f=1n;for(let i=1;i<=m;i++)f*=BigInt(i);return f};
 const multi=m=>fact(6*m)/fact(m)**6n;
 ck(Cstar[0]*6n**BigInt(6*n)===multi(n)*Cstar[1],"normalizing multinomial");
 const d6=d(6*n),d36=d(36*n);
 for(let k=1;k<=n;k++){
  const val=em([Cstar,...Z(4)],evalSeries(U,-k))[0];
  const expect=Q(BigInt((n-k)%2?-1:1)*choose(6*n,6*k)*choose(k+n-1,n)**5n,choose(n,k));
  ck(val[0]===expect[0]&&val[1]===expect[1],"normalized interpolation value");checks++;
  ck(d6%val[1]===0n,"interpolation denominator");checks++;
 }
 const normalized=(p,k)=>em([Cstar,...Z(4)],evalSeries(p,k));
 const stats=[];
 for(const [name,p,base,lc,weight] of [["U",U,1n,d6,5],["V",V,6n**BigInt(6*n),d36,10]]){
   const samples=Array.from({length:5*n},(_,k)=>normalized(p,k));
   let differences=samples.map(v=>v.slice()),den=1n;
   const coeffs=[];
   while(differences.length){
     const a=differences[0];coeffs.push(a);
     for(let j=0;j<=4;j++){
       ck((base*lc**BigInt(weight+j))%a[j][1]===0n,"Newton coefficient denominator");checks++;
       den=lcm(den,a[j][1]);
     }
     differences=differences.slice(1).map((v,i)=>ea(v,differences[i].map(neg)));
   }
   for(let m=0;m<=6*n;m++){
      const expected=normalized(p,m),v=E(0);
      for(let r=0;r<coeffs.length;r++)for(let j=0;j<=4;j++)v[j]=plus(v[j],mul(Q(choose(m,r)),coeffs[r][j]));
      ck(same(v,expected),"Newton reconstruction");checks++;
   }
   stats.push({operator:name,commonDenominatorDigits:den.toString().length,boundDigits:(base*lc**BigInt(weight+4)).toString().length});
 }
 rows.push({n,checks,degreeA:A.length-1,degreeD:D.length-1,maxDegreeU:Math.max(...U.map(v=>v.length-1)),maxDegreeV:Math.max(...V.map(v=>v.length-1)),stats});
}
ck(6n*36n**3n+6n*55n*36n**2n+3n*55n**2n*36n+55n**3n>24n*36n**3n,"exponential bound");
return {status:"PASS",rows,totalChecks:rows.reduce((s,r)=>s+r.checks,0)};
}
console.log(JSON.stringify(audit(),null,2));
