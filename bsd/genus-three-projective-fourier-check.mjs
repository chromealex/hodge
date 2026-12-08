// Finite-field checks for theory-constructive-genus-three-projective-fourier.md.
function mod(x,p){return ((x%p)+p)%p;}
function jac(x,p){x=mod(x,p);let s=1;while(x){while(x%2===0){x/=2;if(p%8===3||p%8===5)s=-s;}[x,p]=[p,x];if(x%4===3&&p%4===3)s=-s;x%=p;}return p===1?s:0;}
function form(m,n,p){let s=1;for(let x of [m,n,m-n,m+n,3*m-n,3*m+n,3*m*m+n*n])s=mod(s*mod(x,p),p);return s;}
function trace(p,A){let s=0;for(let x=0;x<p;x++)s+=jac(x*(x*x+A),p);return -s;}
let counts=0,coeffChecks=0,rectChecks=0,samples=[];
for(const p of [11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]){
 const vals=Array.from({length:p},(_,t)=>jac(form(t,1,p),p)).concat(jac(form(1,0,p),p));let S=vals.reduce((s,x)=>s+x,0),d=vals.filter(Boolean).length;
 if(S!==-2*trace(p,-1)-trace(p,27)||d!==p-6-jac(-3,p))throw Error("directions");
 const g=Array.from({length:p},(_,m)=>Array.from({length:p},(_,n)=>jac(form(m,n,p),p)));
 let fs=[];if(p<=31){for(let a=0;a<p;a++)for(let b=0;b<p;b++)fs.push([a,b]);}else fs=[[0,0],[1,0],[0,1],[1,1],[2,3],[p-1,4]];
 for(const [a,b] of fs){let ker=0;for(let t=0;t<p;t++)if(mod(a*t+b,p)===0)ker=vals[t];if(a===0&&b!==0)ker=vals[p];let h=Array(p).fill(0),j=Array(p).fill(0);for(let m=0;m<p;m++)for(let n=0;n<p;n++){let r=mod(a*m+b*n,p);h[r]+=g[m][n];j[r]+=Math.abs(g[m][n]);}
 for(let r=0;r<p;r++){let expect=(a===0&&b===0)?(r===0?(p-1)*S:0):(r===0?(p-1)*ker:S-ker);let ind=(a===0&&b===0)?(r===0?(p-1)*d:0):(r===0?(p-1)*Math.abs(ker):d-Math.abs(ker));if(h[r]!==expect||j[r]!==ind)throw Error("histogram");coeffChecks++;}}
 for(let q of [1,11,101]){if(q%p===0)continue;let U=p+3,V=2*p+5,cu=Array(p).fill(0),cv=Array(p).fill(0),sum=0,nn=0;
 for(let u=0;u<U;u++)cu[mod(210*(840*(q*u+2)+47),p)]++;
 for(let v=0;v<V;v++)cv[mod(840*(q*v+3)+11,p)]++;
 for(let u=0;u<U;u++)for(let v=0;v<V;v++){let x=g[mod(210*(840*(q*u+2)+47),p)][mod(840*(q*v+3)+11,p)];sum+=x;nn+=Math.abs(x);}
 let s=0,t=0;for(let m=0;m<p;m++)for(let n=0;n<p;n++){s+=cu[m]*cv[n]*g[m][n];t+=cu[m]*cv[n]*Math.abs(g[m][n]);}if(s!==sum||t!==nn)throw Error("rectangle");rectChecks++;}
 counts++;
 if([11,13,29,53].includes(p))samples.push({p,allowedDirections:d,characterSum:S});
}
if(counts!==21||coeffChecks!==87047||rectChecks!==62)throw Error("coverage");
console.log(JSON.stringify({status:"PASS",primes:counts,cyclotomicCoefficientChecks:coeffChecks,rectChecks,samples},null,2));
