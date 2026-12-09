// AR13 exact BigInt regression.
function verify(){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
 function lcm(a,b){return a/gcd(a,b)*b}
 function factors(n){const out=[];for(let p=2n;p*p<=n;p++){let e=0n;while(n%p===0n){n/=p;e++}if(e)out.push([p,e])}if(n>1n)out.push([n,1n]);return out}
 const depth=n=>factors(n).reduce((a,[p,e])=>gcd(a,e),0n);
 function rat(n,d){if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}
 const key=a=>a.join("/");
 function mul(a,b){return rat(a[0]*b[0],a[1]*b[1])}
 function powrat(a,e){if(e<0n){a=[a[1],a[0]];e=-e}return rat(a[0]**e,a[1]**e)}
 const root=(n,g)=>factors(n).reduce((a,[p,e])=>a*p**(e/g),1n);
 function ray(a,b){if(a===0n&&b===0n)return 0;if(a>0n&&b===0n)return 1;if(a===0n&&b>0n)return 2;if(a<0n&&a===b)return 3;return -1}
 let rayChecks=0,rayNonzero=0,indexChecks=0,tripleChecks=0,unitCandidates=0,signedSolutions=0;
 const vec=[];for(let a=-4n;a<=4n;a++)for(let b=-4n;b<=4n;b++)if(ray(a,b)>=0)vec.push([a,b]);
 for(const x of vec)for(const y of vec){const z=[-x[0]-y[0],-x[1]-y[1]];if(ray(...z)<0)continue;const rays=[ray(...x),ray(...y),ray(...z)];rayChecks++;if(rays.every(r=>r===0))continue;assert(new Set(rays).size===3&&rays.every(r=>r>0),"ray support");const magnitudes=[x,y,z].map(([a,b])=>a===0n?b:a>0n?a:-a);assert(magnitudes.every(a=>a===magnitudes[0]),"same coefficient");rayNonzero++}
 // Count fractional exponent cosets directly on the full denominator grid.
 for(let x=1n;x<=12n;x++)for(let y=1n;y<=12n;y++)for(let z=1n;z<=12n;z++){let n=0n;for(let a=0n;a<x;a++)for(let b=0n;b<y;b++)if(z*(a*y+b*x)%(x*y)===0n)n++;assert(n===gcd(gcd(x*y,x*z),y*z),"index");indexChecks++}
 const triples=[];
 for(let X=2n;X<=30n;X++)for(let Y=X+1n;Y<=35n;Y++)if(gcd(X,Y)===1n)triples.push([X,Y,X+Y]);
 // Nontrivial fractional saturation examples include 8+27=35, 25+144=169.
 triples.push([8n,27n,35n],[25n,144n,169n],[16n,81n,97n],[9n,16n,25n]);
 for(const [X,Y,Z] of triples){assert(X+Y===Z&&gcd(X,Y)===1n,"fixture");const gx=depth(X),gy=depth(Y),gz=depth(Z),xr=root(X,gx),yr=root(Y,gy),zr=root(Z,gz);const units=new Map();
 for(let i=-2n*gx;i<=2n*gx;i++)for(let j=-2n*gy;j<=2n*gy;j++){const h=gz*(i*gy+j*gx),den=gx*gy;if(h%den!==0n)continue;const w=mul(mul(powrat([xr,1n],i),powrat([yr,1n],j)),powrat([zr,1n],-h/den));units.set(key(w),w);units.set(key([-w[0],w[1]]),[-w[0],w[1]])}
 const expected=new Set([[rat(X,Z),rat(Y,Z)],[rat(Y,Z),rat(X,Z)],[rat(Z,X),rat(-Y,X)],[rat(-Y,X),rat(Z,X)],[rat(Z,Y),rat(-X,Y)],[rat(-X,Y),rat(Z,Y)]].map(([a,b])=>key(a)+","+key(b)));
 let found=0;for(const a of units.values()){const b=rat(a[1]-a[0],a[1]);if(!units.has(key(b)))continue;assert(expected.has(key(a)+","+key(b)),"unexpected solution");found++}
 assert(found===6,"missing six");tripleChecks++;unitCandidates+=units.size;signedSolutions+=found;
 }
 return {status:"PASS",rayChecks,rayNonzero,indexChecks,tripleChecks,unitCandidates,signedSolutions};
}
console.log(JSON.stringify(verify(),null,2));
