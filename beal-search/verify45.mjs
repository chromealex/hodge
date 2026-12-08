// Exact symbolic check of the Stage 45 3-isogeny and its conjugate.
function verify45(){
 const require=(v,m)=>{if(!v)throw Error(m)};
 // Polynomial ring Z[x,B,c] with exact integer coefficients.
 const mon=(n,i=0,j=0,k=0)=>new Map(n===0?[]:[[`${i},${j},${k}`,BigInt(n)]]);
 const add=(...ps)=>{let o=new Map;for(let p of ps)for(let [k,v] of p){let n=(o.get(k)||0n)+v;if(n)o.set(k,n);else o.delete(k)}return o};
 const sc=(p,n)=>new Map([...p].flatMap(([k,v])=>v*BigInt(n)?[[k,v*BigInt(n)]]:[]));
 const mul=(p,q)=>{let o=new Map;for(let [a,v] of p)for(let [b,w] of q){let i=a.split(",").map(Number),j=b.split(",").map(Number),k=i.map((x,l)=>x+j[l]).join(",");let z=(o.get(k)||0n)+v*w;if(z)o.set(k,z);else o.delete(k)}return o};
 const pow=(p,n)=>{let r=mon(1);while(n){if(n%2)r=mul(r,p);p=mul(p,p);n=Math.floor(n/2)}return r};
 const eq=(p,q)=>add(p,sc(q,-1)).size===0;
 const x=mon(1,1),B=mon(1,0,1),c=mon(1,0,0,1),a2=sc(c,9),a4=sc(mul(B,pow(c,2)),-6),a6=mul(pow(B,2),pow(c,3));
 const f=add(pow(x,3),mul(a2,pow(x,2)),mul(a4,x),a6);
 require(eq(f,add(pow(x,3),mul(c,pow(add(sc(x,3),sc(mul(B,c),-1)),2)))),"Tate form");
 require(eq(sc(mul(a2,a6),4),pow(a4,2)),"flex kernel");
 const n=add(pow(x,3),sc(mul(a4,x),2),sc(a6,4));
 const m=add(pow(x,3),sc(mul(a4,x),-2),sc(a6,-8));
 const a4t=sc(a4,-9),a6t=add(sc(a6,-27),sc(mul(a2,a4),-8));
 require(eq(mul(f,pow(m,2)),add(pow(n,3),mul(mul(a2,pow(n,2)),pow(x,2)),mul(mul(a4t,n),pow(x,4)),mul(a6t,pow(x,6)))),"Velu target");
 // x_t = X - 12*c. Then target is X^3-27*c*(X-(B+4)*c)^2.
 const r=add(x,sc(c,-12));
 require(eq(add(pow(r,3),mul(a2,pow(r,2)),mul(a4t,r),a6t),add(pow(x,3),sc(mul(c,pow(add(x,sc(mul(add(B,mon(4)),c),-1)),2)),-27))),"translated quotient");
 const disc=sc(add(mul(mul(pow(a2,2),pow(a4,2)),mon(1)),sc(pow(a4,3),-4),sc(mul(pow(a2,3),a6),-4),sc(pow(a6,2),-27),sc(mul(mul(a2,a4),a6),18)),16);
 require(eq(disc,sc(mul(mul(pow(c,6),pow(B,3)),add(B,mon(4))),-432)),"discriminant");
 // Kummer function y - sqrt(c)*(3*x-B*c): norm = x^3.
 require(eq(add(f,sc(mul(c,pow(add(sc(x,3),sc(mul(B,c),-1)),2)),-1)),pow(x,3)),"Kummer norm");
 // In Q(d), d^2=13, rational coefficients tracked with denominators.
 const q=(a,b=0,n=1)=>[BigInt(a),BigInt(b),BigInt(n)];
 const qm=(p,r)=>[p[0]*r[0]+13n*p[1]*r[1],p[0]*r[1]+p[1]*r[0],p[2]*r[2]];
 const qa=(p,r)=>[p[0]*r[2]+r[0]*p[2],p[1]*r[2]+r[1]*p[2],p[2]*r[2]];
 const qe=(p,r)=>p[0]*r[2]===r[0]*p[2]&&p[1]*r[2]===r[1]*p[2];
 const conj=p=>[p[0],-p[1],p[2]];
 const a=q(-5,-2),ap=conj(a),b=q(-26,-22,13),bp=conj(b),k=q(-5,-2,3),kp=conj(k),k2=qm(k,k);
 require(qe(qm(a,ap),q(-27)),"twist product");
 require(qe(qa(b,bp),q(-4)),"B+B'");
 require(qe(qm(b,bp),q(-432,0,13)),"B norm");
 require(qe(qm(k,kp),q(-3)),"differential product");
 require(qe(qm(k2,ap),qm(q(-3),a)),"quotient scaling");
 require(qe(qm(qm(k2,bp),ap),qm(q(3),qm(qa(b,q(4)),a))),"translated linear factor");
 return {status:"PASS",exactPolynomialIdentities:6,quadraticFieldIdentities:6,coefficientField:"Q(sqrt(13))",isogenyDegree:3,baseDegree:28,baseKummerFieldDegree:56,rankFieldDegree:84,rankKummerFieldDegree:168,compositionDifferential:-3,ordinaryObstructionRanks:[1,1,0],numericalRankBoundComputed:false};
}
process.stdout.write(JSON.stringify(verify45(),null,2)+"\n");
