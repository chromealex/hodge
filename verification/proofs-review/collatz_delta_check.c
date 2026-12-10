/* Own check of collatz log6-note Prop. (research/collatz 86554c2): delta(n) = S - log2 n - K log2 6 for 2<=n<2^LIM,
   records of delta, max; memoised descent (stop when iterate < n). Also checks S(27)=111, K(27)=41. */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <math.h>
int main(int argc,char**argv){
  int LIM=atoi(argv[1]); uint64_t N=1ULL<<LIM;
  uint16_t*S=malloc(N*2); uint16_t*K=malloc(N*2);
  if(!S||!K){printf("oom\n");return 1;}
  S[1]=0;K[1]=0; double best=-1; uint64_t nbest=0; double l6=log2(6.0);
  for(uint64_t n=2;n<N;n++){
    unsigned __int128 x=n; uint32_t s=0,k=0;
    while(x>=n){ if(x&1){x=3*x+1;k++;} else x>>=1; s++; }
    uint64_t m=(uint64_t)x; s+=S[m]; k+=K[m];
    if(s>65535||k>65535){printf("overflow at %llu\n",(unsigned long long)n);return 1;}
    S[n]=s;K[n]=k;
    double d=s-log2((double)n)-k*l6;
    if(d<-1e-9){printf("NEG delta n=%llu %g\n",(unsigned long long)n,d);}
    if(d>best+1e-12){best=d;nbest=n;printf("record n=%llu S=%u K=%u delta=%.6f\n",(unsigned long long)n,s,k,d);}
  }
  printf("S(27)=%u K(27)=%u; max delta below 2^%d: %.6f at n=%llu\n",S[27],K[27],LIM,best,(unsigned long long)nbest);
  return 0;
}
