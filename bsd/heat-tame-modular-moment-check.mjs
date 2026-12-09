// Exact centered-square and Gaussian modular-form coefficients, not central-value evaluation.
function verify(){
 let checks=0;const ok=(b,msg)=>{if(!b)throw Error(msg);checks++};
 const mod=(a,m)=>(a%m+m)%m;
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return Math.abs(a)};
 function jacobi(a,n){a=mod(a,n);let s=1;while(a){while(a%2===0){a/=2;if(n%8===3||n%8===5)s=-s}if(a%4===3&&n%4===3)s=-s;[a,n]=[n%a,a]}return n===1?s:0}
 const pow=(a,n,q)=>{let r=1;a=mod(a,q);while(n){if(n%2)r=r*a%q;a=a*a%q;n=Math.floor(n/2)}return r};
 const pf=n=>{let v=[];for(let i=2;i*i<=n;i++){if(n%i===0){v.push(i);while(n%i===0)n/=i}}if(n>1)v.push(n);return v};
 const fixtures=[[13,3],[29,7],[41,5],[61,15],[101,25],[197,49],[1373,343]];
 const rows=[];
 for(const [q,m] of fixtures){
  ok((q-1)%(2*m)===0&&m%2===1&&gcd(q,68)===1,"admissible quotient");
  let b=1;while(b*b%q!==q-1)b++;
  let g=2;const factors=pf(q-1);while(factors.some(p=>pow(g,(q-1)/p,q)===1))g++;
  const logs=Array(q).fill(-1);let x=1;for(let j=0;j<q-1;j++){ok(logs[x]<0,"log permutation");logs[x]=j;x=x*g%q}
  const h=(m-1)/2,w=Array.from({length:m},(_,j)=>Math.min(j,m-j)**2);
  for(let j=0;j<m;j++)ok(w[j]-2*w[mod(j-1,m)]+w[mod(j-2,m)]+m*(j===mod(-h,m)?1:0)+m*(j===mod(1-h,m)?1:0)===2,"integral Fourier numerator");
  const bound=1600,base=Array.from({length:bound+1},()=>[0,0]),bins=Array.from({length:bound+1},()=>Array.from({length:m},()=>[0,0]));let ideals=0;
  for(let a=-40;a<=40;a++)for(let c=-40;c<=40;c++){const n=a*a+c*c;if(n<1||n>bound||gcd(n,68)!==1||mod(a,2)!==1||mod(c,2)!==0||mod(a+c,4)!==1)continue;
   const s=jacobi(34,n),u=a*s,v=c*s;base[n][0]+=u;base[n][1]+=v;if(n%q===0)continue;
   const num=mod(a+b*c,q),den=mod(a-b*c,q);ok(num!==0&&den!==0,"unit residues");
   const j=mod(logs[num]-logs[den],m);bins[n][j][0]+=u;bins[n][j][1]+=v;ideals++;
  }
  let nonzeroMoment=0,firstMomentIndex=null;
  for(let n=1;n<=bound;n++){let re=0,im=0,wr=0,wi=0,ordinary=0;
   for(let j=0;j<m;j++){const [a,b]=bins[n][j];const [c,d]=bins[n][mod(-j,m)];ok(a===c&&b===-d,"coefficient conjugation");re+=a;im+=b;wr+=w[j]*a;wi+=w[j]*b;ordinary=mod(ordinary+j*j*a,m);}
   ok(im===0&&base[n][1]===0,"rational augmentation");ok(re===(n%q===0?0:base[n][0]),"q-depletion");ok(wi===0&&mod(wr,m)===ordinary,"rational square moment");
   if(wr!==0){nonzeroMoment++;if(firstMomentIndex===null)firstMomentIndex=n}
  }
  ok(nonzeroMoment>0,"nonzero coefficient, not nonzero central value");
  rows.push({q,m,bound,ideals,nonzeroMoment,firstMomentIndex});
 }
 return {status:"PASS",checks,rows};
}
console.log(JSON.stringify(verify(),null,2));
