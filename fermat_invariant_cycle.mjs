// Exact intersection certificate for the averaged Fermat plane (stage 77).
// Algebraic geometry inputs (excess intersection and normal bundles) are
// explained in docs/handoff-stage78.md. This checks only the finite sums.
import assert from 'node:assert/strict';

export function certificate() {
    const counts = [0,0,0,0];
    const orbit = new Set();
    for(let i=0;i<6;i++) for(let j=0;j<6;j++)
    for(let k=0;k<6;k++) for(let l=0;l<6;l++)
    for(let m=0;m<6;m++) {
        const n=(30-i-j-k-l-m)%6;
        const ratios=[(i-j+6)%6,(k-l+6)%6,(m-n+6)%6];
        orbit.add(ratios.join(','));
    }
    const expected = new Set();
    for(let i=0;i<6;i++) for(let j=0;j<6;j++)
    for(let k=0;k<6;k++) {
        if((i+j+k)%2!==0) continue;
        expected.add([i,j,k].join(','));
        counts[Number(i===0)+Number(j===0)+Number(k===0)]++;
    }
    assert.equal(orbit.size,108);
    assert.deepEqual(orbit,expected);
    assert.deepEqual(counts,[62,39,6,1]);
    const intersection=[0,1,-4,21];
    const sum=counts.reduce((s,n,i)=>s+n*intersection[i],0);
    assert.equal(sum,36);
    // A^2=sum/108=1/3; (A-h^2/6)^2=A^2-1/6=1/6.
    const numerator=6*sum-108, denominator=6*108;
    assert.equal(numerator*6,denominator);
    // Integral cycle beta=108 A -18 h^2; beta^2=108^2/6.
    const integralNorm=108*108/6;
    assert.equal(integralNorm,1944);
    return {orbitSize:orbit.size,counts,intersection,intersectionSum:sum,
            primitiveNorm:'1/6',integralNorm};
}

console.log(JSON.stringify(certificate(),null,2));
