/* Own check of the residue claims of collatz log6-note: for n in [2^L,2^(L+1)) print histogram of S mod 13,31,106
   and the set of K values (for the predicted set R_L, computed in collatz_residue_check.py). */
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
int main(int argc,char**argv){
  int L=atoi(argv[1]); uint64_t N=1ULL<<(L+1);
  uint16_t*S=malloc(N*2),*K=malloc(N*2); S[1]=0;K[1]=0;
  static long h13[13],h31[31],h106[106],kset[4000];
  for(uint64_t n=2;n<N;n++){
    unsigned __int128 x=n; uint32_t s=0,k=0;
    while(x>=n){ if(x&1){x=3*x+1;k++;} else x>>=1; s++; }
    s+=S[(uint64_t)x]; k+=K[(uint64_t)x]; S[n]=s;K[n]=k;
    if(n>=(1ULL<<L)){h13[s%13]++;h31[s%31]++;h106[s%106]++;kset[k]++;}
  }
  printf("L %d\nh13",L); for(int i=0;i<13;i++)printf(" %ld",h13[i]);
  printf("\nh31"); for(int i=0;i<31;i++)printf(" %ld",h31[i]);
  printf("\nh106"); for(int i=0;i<106;i++)printf(" %ld",h106[i]);
  printf("\nK"); for(int i=0;i<4000;i++) if(kset[i]) printf(" %d",i); printf("\n");
}
