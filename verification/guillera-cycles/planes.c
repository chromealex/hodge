// F_p search: affine 2-planes S in A^4(x,y,X,Y) on which E_c = F g (F g - 4 c Y) is a constant times a square
// (Legendre test at all points), for all c in F_p simultaneously. F=x^3-y^2-xy, g=X^3-Y^2-XY.
// usage: planes p  -> prints surviving (plane, c) with number of alive c
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
static int p; static int chi[128]; static int inv[128];
static uint64_t Mplus[128], Mminus[128]; // for r: set of c with chi(r-c)=+1 / -1
static int md(long a){a%=p; return a<0?a+p:a;}
int main(int argc,char**argv){
  p=atoi(argv[1]); int nth=argc>2?atoi(argv[2]):1, me=argc>3?atoi(argv[3]):0;
  for(int a=0;a<p;a++)chi[a]=-1; chi[0]=0; for(int a=1;a<p;a++) chi[(a*a)%p]=1;
  for(int a=1;a<p;a++) for(int b=1;b<p;b++) if(a*b%p==1) inv[a]=b;
  for(int r=0;r<p;r++){Mplus[r]=Mminus[r]=0; for(int c=0;c<p;c++){int v=chi[md(r-c)]; if(v>0)Mplus[r]|=1ULL<<c; if(v<0)Mminus[r]|=1ULL<<c;}}
  uint64_t ALL=(p==64)?~0ULL:((1ULL<<p)-1);
  // echelon forms of 2-dim subspaces of F_p^4: pivots (i<j); v1 has 1 at i, 0 at j, free at k>i,k!=j; v2 has 1 at j, free at k>j.
  long cnt=0, surv=0;
  int coord[4];
  for(int i=0;i<4;i++) for(int j=i+1;j<4;j++){
    int f1[4],n1=0,f2[4],n2=0,fp[4],np_=0;
    for(int k=i+1;k<4;k++) if(k!=j) f1[n1++]=k;
    for(int k=j+1;k<4;k++) f2[n2++]=k;
    for(int k=0;k<4;k++) if(k!=i&&k!=j) fp[np_++]=k; // P0 nonzero only off pivots
    long tot=1; for(int q=0;q<n1+n2+np_;q++) tot*=p;
    for(long idx=me; idx<tot; idx+=nth){
      int v1[4]={0},v2[4]={0},P0[4]={0}; long r=idx;
      v1[i]=1; v2[j]=1;
      for(int q=0;q<n1;q++){v1[f1[q]]=r%p; r/=p;}
      for(int q=0;q<n2;q++){v2[f2[q]]=r%p; r/=p;}
      for(int q=0;q<np_;q++){P0[fp[q]]=r%p; r/=p;}
      cnt++;
      uint64_t ap=ALL&~1ULL, am=ALL&~1ULL; // alive with target sign + / -
      int nzF=0,nzg=0,nzY=0, used=0;
      for(int s=0;s<p && (ap|am);s++) for(int t=0;t<p && (ap|am);t++){
        int x=md(P0[0]+s*v1[0]+t*v2[0]), y=md(P0[1]+s*v1[1]+t*v2[1]);
        int X=md(P0[2]+s*v1[2]+t*v2[2]), Y=md(P0[3]+s*v1[3]+t*v2[3]);
        int F=md((long)x*x%p*x - (long)y*y - (long)x*y), g=md((long)X*X%p*X - (long)Y*Y - (long)X*Y);
        if(F)nzF=1; if(g)nzg=1; if(Y)nzY=1;
        int a=(int)((long)F*g%p); if(!a) continue;
        int b=md(4L*Y);
        if(!b){ // E = a^2 : square for all c
          continue; }
        // E_c = a*(a - c b) = a*b*(a/b - c): chi = chi(a b) * chi(r - c), r = a/b
        int r=(int)((long)a*inv[b]%p); int sg=chi[(long)a*b%p];
        uint64_t plus = sg>0?Mplus[r]:Mminus[r], minus = sg>0?Mminus[r]:Mplus[r];
        // c with E=0 (c=r): no constraint
        uint64_t zero = 1ULL<<r;
        ap &= (plus|zero); am &= (minus|zero); used++;
      }
      if(!(nzF&&nzg&&nzY)) continue;
      uint64_t al=(ap|am)&~1ULL;
      if(al && used>p){ surv++;
        printf("plane P0=(%d,%d,%d,%d) v1=(%d,%d,%d,%d) v2=(%d,%d,%d,%d) alive=%d c:",P0[0],P0[1],P0[2],P0[3],v1[0],v1[1],v1[2],v1[3],v2[0],v2[1],v2[2],v2[3],__builtin_popcountll(al));
        for(int c=0;c<p;c++) if(al>>c&1) printf(" %d",c); printf("\n"); }
    }
  }
  fprintf(stderr,"p=%d planes=%ld survivors=%ld\n",p,cnt,surv);
}
