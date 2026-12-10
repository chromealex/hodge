#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <math.h>
int main(int c,char**v){ int e=atoi(v[1]); uint32_t M=1u<<e;
 uint16_t *S=calloc(M,2),*K=calloc(M,2);
 double L6=log2(6.0), best=0; 
 for(uint32_t n=2;n<M;n++){ uint64_t x=n; int s=0,k=0;
   while(x>=n){ if(x&1){x=3*x+1;k++;} else x>>=1; s++; }
   S[n]=s+S[x]; K[n]=k+K[x];
   double d=S[n]-log2((double)n)-K[n]*L6;
   if(d>best){best=d; printf("record n=%u S=%d K=%d delta=%.6f\n",n,S[n],K[n],d);}
   if(d<=0){printf("NONPOS n=%u %.6f\n",n,d);}
 }
 if(c>2){FILE*f=fopen(v[2],"wb"); fwrite(S,2,M,f); fwrite(K,2,M,f); fclose(f);} return 0;}
