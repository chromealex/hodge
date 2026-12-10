// QM-37 conditional-geometry and invariant-pair algebra controls only.
let geom=0, contraction=0, scales=0;
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const Q=Array.from({length:8},(_,i)=>Array.from({length:4},(_,j)=>j===Math.floor(i/2)?i%2?-1:1:0));
for(let m of [4,6,8,10,16])for(let n of [4,6,10,12]){
 const k=(t,x,y,z,d)=>`${(t+n)%n},${(x+5)%5},${(y+m)%m},${(z+5)%5},${d}`;
 const free=new Set(),faces=new Map(),opp=new Map();
 for(let t=0;t<n;t++)for(let y=0;y<m;y++)free.add(k(t,0,y,0,1));
 for(let t=0;t<n;t++)for(let y=0;y<m;y++){
  let e=[t,0,y,0];
  for(let j of [0,2,3])for(let s of [-1,1]){
   let p=e.slice();if(s===-1)p[j]--;let pi=p.slice(),pj=p.slice();pi[1]++;pj[j]++;
   let f=[k(...p,1),k(...pi,j),k(...pj,1),k(...p,j)],id=f.slice().sort().join("|");faces.set(id,j);
   let nf=f.filter(v=>free.has(v)).length;if(nf!==(j===3?1:2))throw Error("incidence");
   if(j===3){let o=f[0]===k(...e,1)?f[2]:f[0];if(opp.has(o))throw Error("opposite duplicate");opp.set(o,s);}
   geom++;
  }
 }if(faces.size!==4*m*n||opp.size!==2*m*n)throw Error("counts");
}
for(let j=0;j<=100;j++){
 let p=j/100,C=Array.from({length:4},()=>Array(4).fill(0)),scalar=0;const law=[];
 for(let a of Q)for(let b of Q)law.push({a,b,w:(1-p)/64+(dot(a,b)===1?p/8:0)});
 for(let {a,b,w} of law)for(let i=0;i<4;i++)for(let k=0;k<4;k++)C[i][k]+=w*a[i]*b[k];
 for(let u of law)for(let v of law)scalar+=u.w*v.w*dot(u.a,v.a)*dot(u.b,v.b);
 if(Math.abs(scalar-p*p/4)>1e-12||Math.abs(scalar-C.flat().reduce((s,v)=>s+v*v,0))>1e-12)throw Error("contraction");
 contraction++;
}
const kappa=11/(3*Math.PI**2), exponent=Math.PI*kappa-1;
for(let L of [10,100,1000,10000]){
 const b=kappa*L,logM=.5*Math.log(b)-Math.PI*b+L;
 if(Math.abs(logM-(.5*Math.log(b)-exponent*L))>1e-10*L)throw Error("scale");scales++;
}
console.log(JSON.stringify({status:"PASS",geom,contraction,scales,total:geom+contraction+scales,kappa,exponent}));
