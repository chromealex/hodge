#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
static int T32[32][32];
static void load_tab(const char*fn){FILE*f=fopen(fn,"r");int c,d,v,n=0;while(fscanf(f,"%d %d %d",&c,&d,&v)==3){T32[c][d]=v;n++;}fclose(f);if(n!=768){fprintf(stderr,"tab\n");exit(1);}}
static inline long m32(long x){x%=32;return x<0?x+32:x;}
/* value of {oo -> x/N}, normalized {oo->0}=1, plus symbol of y^2=x^3-x */
static long sym(long x,long N){
  long a=x,b=N; /* r=a/b, b>0 */
  long q=a/b, r=a%b; if(r<0){r+=b;q--;}
  long pm1=1,qm1=0,p0=q,q0=1; long s=0; int k=0;
  for(;;){
    long det=p0*qm1-pm1*q0; long c=q0,d=(det==1)?qm1:-qm1;
    s-=T32[m32(c)][m32(d)];
    if(r==0)break;
    long na=b,nb=r; q=na/nb; r=na%nb; b=nb;
    long p1=q*p0+pm1,q1=q*q0+qm1; pm1=p0;qm1=q0;p0=p1;q0=q1;k++;
  }
  return s;
}
