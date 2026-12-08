// Independent exact rational-function audit; Node.js, no dependencies.
// Coefficients in ascending powers; every polynomial coefficient is BigInt.
function audit(){
const ck=(b,m)=>{if(!b)throw Error(m)};
const abs=n=>n<0n?-n:n,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const trim=a=>{a=a.slice();while(a.length&&!a[a.length-1])a.pop();return a};
const pa=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)));
const ps=(a,c)=>trim(a.map(v=>v*c)),pm=(a,b)=>{if(!a.length||!b.length)return [];const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return trim(c)};
const pd=a=>trim(a.slice(1).map((v,i)=>v*BigInt(i+1)));
const content=a=>a.reduce(gcd,0n);
const prim=a=>{if(!a.length)return [];const c=content(a)*(a.at(-1)<0n?-1n:1n);return a.map(v=>v/c)};
const rem=(a,b)=>{while(a.length>=b.length){const k=a.length-b.length,c=a.at(-1);a=prim(pa(ps(a,b.at(-1)),ps(Array(k).fill(0n).concat(b),-c)))}return a};
const pg=(a,b)=>{a=prim(a);b=prim(b);while(b.length)[a,b]=[b,rem(a,b)];return a};
const pdiv=(a,b)=>{const q=Array(Math.max(0,a.length-b.length+1)).fill(0n);while(a.length>=b.length){const k=a.length-b.length;ck(a.at(-1)%b.at(-1)===0n,"nonintegral exact polynomial division");const c=a.at(-1)/b.at(-1);q[k]=c;a=pa(a,ps(Array(k).fill(0n).concat(b),-c))}ck(!a.length,"nonzero polynomial remainder");return trim(q)};
function rf(n,d=[1n]){n=trim(n);d=trim(d);ck(d.length,"zero denominator");if(!n.length)return [[],[1n]];const g=pg(n,d);if(g.length>1){n=pdiv(n,g);d=pdiv(d,g)}const c=gcd(content(n),content(d))*(d.at(-1)<0n?-1n:1n);return [n.map(v=>v/c),d.map(v=>v/c)]}
const C=(a,b=1)=>rf([BigInt(a)],[BigInt(b)]),O=C(0),I=C(1),X=rf([0n,1n]);
const A=(a,b)=>rf(pa(pm(a[0],b[1]),pm(b[0],a[1])),pm(a[1],b[1]));
const N=a=>[ps(a[0],-1n),a[1]],S=(a,b)=>A(a,N(b)),M=(a,b)=>rf(pm(a[0],b[0]),pm(a[1],b[1])),D=(a,b)=>rf(pm(a[0],b[1]),pm(a[1],b[0]));
const pow=(a,n)=>{let b=I;for(let i=0;i<n;i++)b=M(b,a);return b};
const der=a=>rf(pa(pm(pd(a[0]),a[1]),ps(pm(a[0],pd(a[1])),-1n)),pm(a[1],a[1]));
const eq=(a,b)=>!S(a,b)[0].length,zero=a=>!a[0].length;
const sum=xs=>xs.reduce(A,O);
const evalp=(a,f)=>a.reduceRight((s,c)=>A(M(s,f),C(c)),O);
const sub=(a,f)=>D(evalp(a[0],f),evalp(a[1],f));
const fmt=a=>({num:a[0].map(String),den:a[1].map(String)});
function expand(offsets){let c=[I];for(const off of offsets){const out=Array(c.length+1).fill(O);for(let i=0;i<c.length;i++){out[i]=A(out[i],A(M(X,der(c[i])),M(off,c[i])));out[i+1]=A(out[i+1],M(X,c[i]))}c=out}return c}
function hyper(label){const a=label.split("").map(Number),distinct=[...new Set(a)],num=a.slice().sort((x,y)=>x-y).filter((v,i,b)=>i&&v===b[i-1]),den=[1,2,3,4,5,6].filter(v=>!distinct.includes(v));
const l=expand(den.map(j=>C(j-6,6))),r=expand(num.map(j=>C(j,6))),raw=l.map((v,i)=>S(v,M(X,r[i])));return {num,den,op:raw.map(v=>D(v,raw.at(-1)))}}
const gauss=(a,b,c)=>[D(S(c,M(A(A(a,b),I),X)),M(X,S(I,X))),D(N(M(a,b)),M(X,S(I,X)))];
const labels=["111111","111135","111144","111225","111234","111333","112233","122223"];
const expected=[[[1,1,1,1,1],[2,3,4,5,6]],[[1,1,1],[2,4,6]],[[1,1,1,4],[2,3,5,6]],[[1,1,2],[3,4,6]],[[1,1],[5,6]],[[1,1,3,3],[2,4,5,6]],[[1,2,3],[4,5,6]],[[2,2,2],[4,5,6]]];
const ops=Object.fromEntries(labels.map(label=>[label,hyper(label)]));
for(let i=0;i<labels.length;i++){const {num,den}=ops[labels[i]];ck(num.join()==expected[i][0].join()&&den.join()==expected[i][1].join(),"residue offsets "+labels[i])}
// Full symmetric-square operator by its action on product jets.
const G1=gauss(C(1,12),C(1,12),C(2,3)),G2=gauss(C(1,6),C(1,6),C(5,6)),GS=gauss(C(1,12),C(1,4),C(5,6));
let productJetChecks=0;
for(const [label,[p,q]] of [["111135",G1],["122223",G2],["112233",GS]]){
 const connection=[[O,I,O],[M(C(-2),q),N(p),C(2)],[O,N(q),M(C(-2),p)]];
 const rows=[[I,O,O]];
 for(let i=0;i<3;i++){const v=rows.at(-1);rows.push(v.map((f,j)=>A(der(f),sum(v.map((a,k)=>M(a,connection[k][j]))))))}
 const l=ops[label].op;ck([0,1,2].every(j=>zero(sum(l.map((a,i)=>M(a,rows[i][j]))))),"product-jet operator "+label);productJetChecks++;
}
ck(ops["111234"].op.every((v,i)=>eq(v,[G2[1],G2[0],I][i])),"rank-two Gauss");
// Independent solve of the exact-differential equation. Outer arrays are
// polynomials in the curve coordinate with coefficients in Q(k).
const xa=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>A(a[i]||O,b[i]||O));
const xm=(a,b)=>{if(!a.length||!b.length)return [];const c=Array(a.length+b.length-1).fill(O);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=A(c[i+j],M(a[i],b[j]));return c};
const xs=(a,s)=>a.map(x=>M(x,s));
const xd=a=>a.slice(1).map((x,i)=>M(x,C(i+1)));
const P=[M(C(2),X),M(C(3),X),O,I],Pk=[C(2),C(3)],Px=xd(P);
const cols=[xs(xm(Pk,P),C(-1,2)),xm(P,P)];
for(let j=0;j<=4;j++){const r=Array(j).fill(O).concat([I]);cols.push(xa(xs(xm(xd(r),P),C(-1)),xs(xm(r,Px),C(3,2))))}
const rhs=xs(xm(Pk,Pk),C(-3,4)),matrix=Array.from({length:7},(_,i)=>cols.map(c=>c[i]||O).concat([rhs[i]||O]));
for(let j=0;j<7;j++){const k=matrix.findIndex((r,i)=>i>=j&&!zero(r[j]));ck(k>=0,"singular PF solve");[matrix[j],matrix[k]]=[matrix[k],matrix[j]];const f=matrix[j][j];matrix[j]=matrix[j].map(v=>D(v,f));for(let i=0;i<7;i++)if(i!==j&&!zero(matrix[i][j])){const f=matrix[i][j];matrix[i]=matrix[i].map((v,k)=>S(v,M(f,matrix[j][k]))) }}
const solution=matrix.map(r=>r[7]),[ep,eq0]=solution;
ck(eq(ep,D(A(M(C(2),X),I),M(X,A(X,I))))&&eq(eq0,D(S(M(C(27),X),C(4)),M(C(144),M(pow(X,2),A(X,I))))),"elliptic PF solution");
ck(Array.from({length:7},(_,i)=>eq(sum(cols.map((c,j)=>M(c[i]||O,solution[j]))),rhs[i]||O)).every(Boolean),"elliptic exact differential residual");
// Pull back ordinary operators, then verify the full gauge identity.
function pull([p,q],f){const d=der(f);return [S(M(sub(p,f),d),D(der(d),d)),M(sub(q,f),pow(d,2))]}
function gauge(source,target,label){const [p,q]=source,[pp,qq]=target,l=M(C(1,2),S(p,pp));ck(eq(q,sum([der(l),pow(l,2),M(pp,l),qq])),"gauge residual "+label);return {label,logGaugeDerivative:fmt(l)}}
const elliptic=[ep,eq0],k1=D(X,S(I,X)),z2=D(pow(A(X,C(27)),2),M(C(108),X)),j2=D(M(A(X,C(27)),pow(A(X,C(243)),3)),pow(X,3)),k2=D(j2,S(C(1728),j2));
const sh=D(N(pow(S(X,I),2)),M(C(4),X)),Gsh=gauss(C(1,24),C(5,24),C(3,4));
const gauges=[gauge(G1,pull(elliptic,k1),"elliptic j=1728z"),gauge(pull(G2,z2),pull(elliptic,k2),"elliptic h-cover"),gauge(GS,pull(Gsh,sh),"Shimura cover")];
// Invariant coordinate and gauge: z=1/x, y=z^(-1/6)v(x).
const invariant=ops["111111"];const upper=invariant.den.map(j=>7-j).sort((a,b)=>a-b);
ck(upper.join()==="1,2,3,4,5"&&invariant.num.every(j=>j===1),"invariant reciprocal transform");
return {status:"PASS",residueOperators:labels.length,rankTwoIdentity:true,productJetChecks,ellipticExactDifferential:true,ellipticPF:{p:fmt(ep),q:fmt(eq0),R:solution.slice(2).map(fmt)},gauges,invariantTransform:{variable:"x=1/z",gauge:"y=z^(-1/6)*v(x)",numerator:upper,denominator:[6,6,6,6,6]}}
}
console.log(JSON.stringify(audit(), null, 2));
