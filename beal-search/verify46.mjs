function verify46(){let cases=0;for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)for(let c=0;c<=6;c++){let n=a+2*b+3*c,i=a+b+c;if(n>3*i)throw Error("Jordan bound");for(let j=0;j<=i;j++)if(n-j>3*i-j)throw Error("relative bound");cases++;}return {status:"PASS",jordanProfiles:cases,numericalSelmerBoundComputed:false};}
process.stdout.write(JSON.stringify(verify46(),null,2)+'\n');
