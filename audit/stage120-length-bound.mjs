// Stage 120: exact integer checks for the conservative Noetherian complexity bound.
// This does not construct the connection matrices or compute the Tjurina length.
function audit(){
  const check=(v,m)=>{if(!v)throw Error(m)};
  function bin(n,k){let r=1n;for(let i=1n;i<=BigInt(k);i++)r=r*BigInt(n+1-Number(i))/i;return r}
  const rows=[6,12,18,24,30].map(d=>({degree:d,monomials:Number(bin(d+5,5))}));
  const D=BigInt(rows.reduce((s,r)=>s+r.monomials,0)),n=426n,m=2606n,alpha=D+2n,beta=alpha;
  check(rows.map(r=>r.monomials).join()==="462,6188,33649,118755,324632","monomial count");
  check(D===483686n&&alpha<10n**6n&&m+1n<10n**4n,"degree bounds");
  check(3n*n<10n**4n&&3n*(n+m)<10n**4n&&n<10n**3n,"Q estimate");
  // ln(n)+1<8: n<e^7, since e>5/2 and (5/2)^7>426.
  check(n*2n**7n<5n**7n,"log estimate");
  const lq=1400n;
  check(4n+4n*8n+3n*n<lq,"log10 Q");
  check(2n*alpha*(n+m+2n)<10n**10n&&2n*alpha*(n+2n)<10n**10n,"first expression base");
  check(beta<10n**6n&&n<10n**1400n,"second expression base");
  const l1=lq+2n*(m+n)*(4n+6n+10n*(2n*m+2n)+2n);
  const l2=lq+2n*(m+n)*(1n+(lq+1n)*n+(lq+7n));
  check(l1<4000000000n&&l2<4000000000n,"coarse bound");
  return {status:"PASS",variables:Number(n),chainOrder:Number(m),rows,commonDenominatorDegreeUpperBound:Number(D),chainDegreeUpperBound:Number(alpha),equationDegreeUpperBound:Number(beta),log10UpperFirst:String(l1),log10UpperSecond:String(l2),coarseBound:"10^4000000000"};
}
console.log(JSON.stringify(audit(),null,2));
