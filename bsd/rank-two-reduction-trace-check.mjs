// Finite fixture replay; separate exact group enumeration from independent point counts.
function verify(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 const mod=(a,p)=>(a%p+p)%p;
 const inv=(a,p)=>{let b=p,u=1,v=0;a=mod(a,p);while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}ok(a===1,"inverse");return mod(u,p)};
 const sqrt=n=>{let s=Math.floor(Math.sqrt(n));ok(s*s<=n&&(s+1)**2>n,"integer sqrt");return s};
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
 const primes=Array.from({length:1008},(_,i)=>i+2).filter(n=>{for(let p=2;p*p<=n;p++)if(n%p===0)return false;return true});
 const fixture=[[210,[[5,2],[6,1]]],[138,[[24,1],[25,2]]],[154,[[9,2],[18,7]]],[2530,[[23,22],[32,23]]]];
 const rows=[];
 for(const [D,params] of fixture){
  let good=0,unique=0,withTorsion=0,largerThanHasse=0,ambiguous=0,ordinary=0,ordinaryUnique=0,cmSignUnique=0,cmSignWithI=0,cmAmbiguous=0;
  let points=params.map(([m,n])=>{let V=m*n*(m*m-n*n),s=sqrt(V/D);ok(D*s*s===V&&gcd(m,n)===1,"triangle");return {m,n,s}});
  for(const p of primes){
   if(D%p===0)continue;good++;
   const A=mod(-D*D,p);
   function on(P){return P===null||mod(P[1]**2-P[0]**3-A*P[0],p)===0}
   function add(P,Q){if(!P)return Q;if(!Q)return P;let [x,y]=P,[z,w]=Q;if(x===z&&mod(y+w,p)===0)return null;let m=x===z?mod((3*x*x+A)*inv(2*y,p),p):mod((w-y)*inv(z-x,p),p);let X=mod(m*m-x-z,p);return [X,mod(m*(x-X)-y,p)]}
   const gens=points.map(({m,n,s})=>n%p===0?null:[mod(D*m*inv(n,p),p),mod(D*D*s*inv(n*n,p),p)]);ok(gens.every(on),"reduced points");
   const T=[[0,0],[D%p,0]];ok(T.every(on),"torsion");
   let width=sqrt(4*p),low=p+1-width,high=p+1+width;
   function size(gens){let queue=[null],seen=new Set(["O"]);for(let j=0;j<queue.length;j++)for(let g of gens){let R=add(queue[j],g),key=R===null?"O":R.join(",");ok(on(R),"group law");if(!seen.has(key)){seen.add(key);queue.push(R);ok(queue.length<=high,"Hasse bound")}}return queue.length}
   let g=size(gens),gt=size([...gens,...T]);ok(gt%g===0,"inclusion");
   const candidates=(d)=>{let out=[];for(let n=Math.ceil(low/d)*d;n<=high;n+=d)out.push(n);return out};
   const a=candidates(g),b=candidates(gt);ok(a.length&&b.length,"Hasse multiples");
   if(g>2*width){largerThanHasse++;ok(a.length===1,"uniqueness theorem")}
   let residues=new Int32Array(p);for(let y=0;y<p;y++)residues[y*y%p]++;
   let actual=1;for(let x=0;x<p;x++)actual+=residues[mod(x*x*x+A*x,p)];
   ok(a.includes(actual)&&b.includes(actual),"independent count");
   if(a.length===1){unique++;ok(a[0]===actual,"recovered trace")}else ambiguous++;
   if(b.length===1){withTorsion++;ok(b[0]===actual,"torsion recovered trace")}
   if(p%4===1){
    ordinary++;if(a.length===1)ordinaryUnique++;
    let aa=0,bb=0;for(let x=1;x*x<p;x+=2){let y=sqrt(p-x*x);if(y*y+x*x===p&&y%2===0){aa=x;bb=y;break}}
    ok(aa>0&&bb>0,"CM representation");
    const i=Array.from({length:p},(_,x)=>x).find(x=>(x*x+1)%p===0);ok(i!==undefined,"CM root");
    const gi=gens.map(P=>P===null?null:[mod(-P[0],p),mod(i*P[1],p)]);
    ok(gi.every(on),"CM images");
    let g4=size([...gens,...gi]);ok(g4%g===0,"CM subgroup inclusion");
    let possible=[p+1-2*aa,p+1+2*aa];
    ok(possible.includes(actual),"CM trace magnitude");
    if(possible.filter(x=>x%g===0).length===1)cmSignUnique++;
    let filtered=possible.filter(x=>x%g4===0);ok(filtered.includes(actual),"CM candidate count");
    if(filtered.length===1){cmSignWithI++;ok(filtered[0]===actual,"CM unique trace")}
    else {cmAmbiguous++;let d=g4/gcd(g4,4);ok(aa%d===0&&(bb*bb+1)%d===0,"ambiguity divisor")}
   }else ok(actual===p+1,"inert trace");
  }
  rows.push({D,good,unique,withTorsion,largerThanHasse,ambiguous,ordinary,ordinaryUnique,cmSignUnique,cmSignWithI,cmAmbiguous})
 }
 return {status:"PASS",maxPrime:1009,rows};
}
console.log(JSON.stringify(verify(),null,2));
