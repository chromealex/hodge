// count matrix for Jacobi sums over F_{l^f}: cnt[i][j] = #{v != 0,1 : log v = i mod 33, log(1-v) = j mod 33}; prints log(2) mod 33
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
int l,f; int64_t q; int irr[16];
// element as integer index base l (coeffs c0..c_{f-1})
static inline int64_t mulx(int64_t a){ // multiply by x mod irr (monic degree f, irr[0..f-1] low coeffs)
  int c[16]; for(int i=0;i<f;i++){c[i]=a%l;a/=l;}
  int top=c[f-1];
  for(int i=f-1;i>0;i--) c[i]=c[i-1]; c[0]=0;
  for(int i=0;i<f;i++){ c[i]=(c[i]-top*irr[i])%l; if(c[i]<0)c[i]+=l;}
  int64_t r=0; for(int i=f-1;i>=0;i--) r=r*l+c[i]; return r;
}
int main(int argc,char**argv){
  l=atoi(argv[1]); f=atoi(argv[2]); for(int i=0;i<f;i++) irr[i]=atoi(argv[3+i]);
  q=1; for(int i=0;i<f;i++) q*=l;
  int32_t *lg=malloc(sizeof(int32_t)*q); memset(lg,0xff,sizeof(int32_t)*q);
  // assume x is primitive (caller ensures); generate powers
  int64_t a=1; for(int64_t k=0;k<q-1;k++){ if(lg[a]!=-1){fprintf(stderr,"not primitive at %lld\n",(long long)k);return 1;} lg[a]=k%33; a=mulx(a);} 
  if(a!=1){fprintf(stderr,"order fail\n");return 1;}
  static long long cnt[33][33]; memset(cnt,0,sizeof cnt);
  for(int64_t v=2; v<q; v++){ // v as poly; 1-v
     int c[16]; int64_t t=v; for(int i=0;i<f;i++){c[i]=t%l;t/=l;}
     c[0]=(1-c[0])%l; if(c[0]<0)c[0]+=l; for(int i=1;i<f;i++) c[i]=(l-c[i])%l;
     int64_t w=0; for(int i=f-1;i>=0;i--) w=w*l+c[i];
     if(w==0) continue;
     cnt[lg[v]][lg[w]]++;
  }
  printf("%d\n", lg[2%l]);
  for(int i=0;i<33;i++){for(int j=0;j<33;j++) printf("%lld ",cnt[i][j]); printf("\n");}
  return 0;
}
