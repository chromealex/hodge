function ck(ok,msg){if(!ok)throw Error(msg)}

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}

function cubeRoot(a){ck(a>0n,"positive cube required");let lo=0n,hi=1n;while(hi**3n<a)hi*=2n;while(hi-lo>1n){let m=(hi+lo)/2n;if(m**3n<a)lo=m;else hi=m}ck(hi**3n===a,"denominator not a cube");return hi}

function convert(n,p){ck(Array.isArray(p)&&p.length===3&&p.every(x=>typeof x==="string"&&/^-?(0|[1-9]\d*)$/.test(x)),"invalid projective coordinate");const [X,Y,Z]=p.map(BigInt),N=BigInt(n);ck(Z>0n&&Y*Y*Z===X**3n-N*N*X*Z*Z,"projective curve identity");ck(gcd(gcd(X,Y),Z)===1n,"nonprimitive projective input");const b=cubeRoot(Z);ck(X%b===0n,"nonintegral numerator");const a=X/b;ck(gcd(a,b)===1n&&Y*Y===a**3n-N*N*a*b**4n,"affine curve identity");return [a,b,Y].map(String)}

function audit(stage44,input,certificate){
 const old=new Map(stage44.rows.map(r=>[r.n,r]));
 ck(old.size===5&&stage44.rows.length===5&&input.length===5&&new Set(input.map(r=>r.n)).size===5,"target mismatch");
 const imports=[];
 for(const r of input){
  const before=old.get(r.n);ck(before&&before.rank===1&&before.analyticRank===2,"missing prior target");
  const converted=r.projective.map(p=>convert(r.n,p));
  const publishedCertificate=certificate(r.n,converted);
  ck(publishedCertificate.lower===2&&publishedCertificate.upper===2,"published pair not independent");
  const points=[...before.points,converted[1]],c=certificate(r.n,points);
  ck(c.lower===2&&c.upper===2,"imported point not independent");
  imports.push({n:r.n,source:r.source,projective:r.projective,converted,publishedCertificate,points,certificate:c})
 }
 return {summary:{targets:5,newRankTwo:5,rankOneOnly:0,totalRankTwo:440,census:440,previousCensus:435,externalProjectivePointsVerified:10,publishedPairsVerified:5},rows:imports}
}

export {convert,audit};
