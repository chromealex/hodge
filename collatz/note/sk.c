#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
int main(int c,char**v){ int e=atoi(v[1]); uint32_t M=1u<<e;
 uint16_t *S=calloc(M,2),*K=calloc(M,2);
 for(uint32_t n=2;n<M;n++){ uint64_t x=n; int s=0,k=0;
   while(x>=n){ if(x&1){x=3*x+1;k++;} else x>>=1; s++; }
   S[n]=s+S[x]; K[n]=k+K[x]; }
 FILE*f=fopen(v[2],"wb"); fwrite(S,2,M,f); fwrite(K,2,M,f); fclose(f); return 0;}
