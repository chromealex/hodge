// Enumerate types of rational curves in Z° (degree D, support k points) and scan all psi in F_p.
// usage: rc_full D k p shard nshard [countonly] ; output lines per nonempty type + summary.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include <math.h>
typedef int64_t ll; static ll p; static int D,K;
static ll md(ll a){a%=p;return a<0?a+p:a;}
static ll pw(ll a,ll e){ll r=1;a=md(a);while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;}
static ll inv(ll a){return pw(a,p-2);}
static int vecs[512][6]; static int nv;
static int m[6]; static int sel[6];
static int perms[720][6]; static int nperm;
static ll *H, *HP; static ll targ[3], conif;
static long ntypes=0, nscanned=0; static int shard,nshard,countonly;
static ll maxsol; static char *only=NULL;
static void gen_vecs(int j,int rem,int *cur){ if(j==K-1){cur[j]=rem; memcpy(vecs[nv++],cur,sizeof(int)*6); return;} for(int a=0;a<=rem;a++){cur[j]=a; gen_vecs(j+1,rem-a,cur);} }
static int cmpvec(const int*a,const int*b){ for(int j=0;j<K;j++){ if(a[j]!=b[j]) return a[j]<b[j]?-1:1;} return 0; }
static int cmpv(const void*a,const void*b){ return cmpvec((const int*)a,(const int*)b); }
static void poly_of(const int *e, ll *pts, ll *out){
  for(int i=0;i<=D;i++) out[i]=0; out[0]=1; int deg=0;
  for(int j=0;j<K;j++){ if(pts[j]<0) continue; for(int r=0;r<e[j];r++){ for(int i=deg+1;i>=0;i--){ ll v=(i>0?out[i-1]:0) - pts[j]*out[i]; out[i]=md(v);} deg++; } } }
static void scan_type(int b[6][6]){
  memset(H,0,p*sizeof(ll)); ll tot=0;
  int nfree = K>3? K-3:0; ll ncfg=1; for(int q=0;q<nfree;q++) ncfg*=p;
  for(ll ci=0; ci<ncfg; ci++){
    ll pts[6]; pts[0]=0; pts[1]=1; pts[2]=-1; ll r=ci; int bad=0;
    for(int q=0;q<nfree;q++){ pts[3+q]=r%p; r/=p; if(pts[3+q]<2) bad=1; for(int q2=0;q2<q;q2++) if(pts[3+q2]==pts[3+q]) bad=1; }
    if(bad) continue;
    ll M[8][8], col[8];
    for(int i=0;i<7;i++){ poly_of(i<6?b[i]:m, pts, col); for(int rr=0;rr<=D;rr++) M[rr][i]=(i<6)?col[rr]:md(-col[rr]); }
    int rows=D+1,np=0,pc[8]; for(int i=0;i<7;i++) pc[i]=-1;
    for(int c=0;c<7&&np<rows;c++){ int pr=-1; for(int rr=np;rr<rows;rr++) if(M[rr][c]){pr=rr;break;} if(pr<0) continue;
      for(int q=0;q<7;q++){ll t=M[np][q];M[np][q]=M[pr][q];M[pr][q]=t;} ll iv=inv(M[np][c]); for(int q=0;q<7;q++) M[np][q]=M[np][q]*iv%p;
      for(int rr=0;rr<rows;rr++) if(rr!=np&&M[rr][c]){ ll f=M[rr][c]; for(int q=0;q<7;q++) M[rr][q]=md(M[rr][q]-f*M[np][q]); }
      pc[c]=np++; }
    int fr[8],nf=0; for(int c=0;c<7;c++) if(pc[c]<0) fr[nf++]=c;
    if(!nf) continue;
    ll cnt=1; for(int q=1;q<nf;q++) cnt*=p;
    if(cnt*ncfg>maxsol){ printf("SKIP"); for(int i=0;i<6;i++){printf(" ;");for(int j=0;j<K;j++)printf(" %d",b[i][j]);} printf("\n"); return; }
    ll fv[8];
    for(ll idx=0;idx<cnt;idx++){ ll rr=idx; fv[0]=1; for(int q=1;q<nf;q++){fv[q]=rr%p;rr/=p;}
      ll c[7]={0}; for(int q=0;q<nf;q++) c[fr[q]]=fv[q];
      for(int c2=0;c2<7;c2++) if(pc[c2]>=0){ ll v=0; for(int q=0;q<nf;q++) v+=M[pc[c2]][fr[q]]*fv[q]; c[c2]=md(-v);}
      int z=0; for(int q=0;q<7;q++) if(!c[q]) z=1; if(z) continue;
      ll num=1; for(int q=0;q<6;q++) num=num*c[q]%p; H[num*inv(pw(c[6],6))%p]++; tot++; }
  }
  nscanned++;
  if(!tot) return;
  double mean=(double)tot/(p-1), var=0; for(ll c=1;c<p;c++){double d=H[c]-mean; var+=d*d;} double sd=sqrt(var/(p-1)); if(sd<1e-9) sd=1;
  double z[4]; ll tv[4]={targ[0],targ[1],targ[2],conif}; for(int q=0;q<4;q++) z[q]=(H[tv[q]]-mean)/sd;
  ll best=1; for(ll c=1;c<p;c++) if(H[c]>H[best]) best=c;
  for(ll c=1;c<p;c++) HP[c]+=H[c];
  printf("T m="); for(int j=0;j<K;j++) printf("%d",m[j]); printf(" b=");
  for(int i=0;i<6;i++){ for(int j=0;j<K;j++) printf("%d",b[i][j]); printf(i<5?",":""); }
  printf(" tot=%ld mean=%.1f sd=%.1f z=%.2f,%.2f,%.2f,%.2f max=%ld:%.2f\n",tot,mean,sd,z[0],z[1],z[2],z[3],best,(H[best]-mean)/sd);
}
static void check_type(){
  // build b from sel; canonical under perms preserving m
  int b[6][6]; for(int i=0;i<6;i++) memcpy(b[i],vecs[sel[i]],sizeof(int)*6);
  int nonc=0; for(int i=0;i<6;i++) if(cmpvec(b[i],m)) nonc=1; if(!nonc) return;
  for(int t=0;t<nperm;t++){ int bb[6][6]; for(int i=0;i<6;i++) for(int j=0;j<K;j++) bb[i][j]=b[i][perms[t][j]];
    qsort(bb,6,sizeof(bb[0]),cmpv); int c=0; for(int i=0;i<6&&!c;i++) c=cmpvec(bb[i],b[i]); if(c<0) return; }
  ntypes++;
  if(countonly) return;
  if(only){ char buf[256]; int q=0; q+=sprintf(buf+q,"m="); for(int j=0;j<K;j++) q+=sprintf(buf+q,"%d",m[j]); q+=sprintf(buf+q," b=");
    for(int i=0;i<6;i++){ for(int j=0;j<K;j++) q+=sprintf(buf+q,"%d",b[i][j]); if(i<5) q+=sprintf(buf+q,","); }
    if(strcmp(buf,only)) return; }
  else if((ntypes % nshard)!=shard) return;
  scan_type(b);
}
static void rec(int start,int left,int *rem){
  if(left==0){ for(int j=0;j<K;j++) if(rem[j]) return; check_type(); return; }
  for(int idx=start;idx<nv;idx++){ int ok=1; for(int j=0;j<K;j++) if(vecs[idx][j]>rem[j]){ok=0;break;} if(!ok) continue;
    // prune: remaining left-1 vectors each sum D must fit: total rem sum = left*D always holds
    int r2[6]; for(int j=0;j<K;j++) r2[j]=rem[j]-vecs[idx][j]; sel[6-left]=idx; rec(idx,left-1,r2); }
}
static void gen_m(int j,int rem,int prev){
  if(j==K-1){ if(rem<prev) return; m[j]=rem;
    nperm=0; int a[6]; for(int i=0;i<K;i++) a[i]=i;
    // all perms of K preserving m (and support positions are equivalent under PGL2 when free points vary)
    int idx[6]; for(int i=0;i<K;i++) idx[i]=0; // Heap's algorithm
    memcpy(perms[nperm++],a,sizeof(a)); int i=0; while(i<K){ if(idx[i]<i){ int s=(i%2==0)?0:idx[i]; int t=a[s];a[s]=a[i];a[i]=t; memcpy(perms[nperm++],a,sizeof(a)); idx[i]++; i=0;} else {idx[i]=0;i++;} }
    int w=0; for(int t=0;t<nperm;t++){ int ok=1; for(int q=0;q<K;q++) if(m[perms[t][q]]!=m[q]) ok=0; if(ok) memcpy(perms[w++],perms[t],sizeof(int)*6);} nperm=w;
    int rem6[6]; for(int q=0;q<K;q++) rem6[q]=6*m[q]; rec(0,6,rem6); return; }
  for(int a=prev;a<=rem-(K-1-j)*a && a<=rem;a++){ m[j]=a; gen_m(j+1,rem-a,a); }
}
int main(int argc,char**argv){
  D=atoi(argv[1]);K=atoi(argv[2]);p=atoll(argv[3]);shard=atoi(argv[4]);nshard=atoi(argv[5]);countonly=argc>6 && !strcmp(argv[6],"c"); if(argc>6 && strcmp(argv[6],"c")) only=argv[6];
  maxsol=(ll)p*p*4; if(getenv("MAXSOL")) maxsol=atoll(getenv("MAXSOL"));
  H=calloc(p,sizeof(ll)); HP=calloc(p,sizeof(ll));
  targ[0]=inv(pw(10,6)); targ[1]=md(-inv(pw(8,6))); targ[2]=md(-inv(pw(80,3)*pw(6,6)%p)); conif=inv(pw(6,6));
  int cur[6]; gen_vecs(0,D,cur);
  gen_m(0,D,1);
  fprintf(stderr,"D=%d k=%d types=%ld scanned=%ld\n",D,K,ntypes,nscanned);
  if(!countonly){ double mean=0; for(ll c=1;c<p;c++) mean+=HP[c]; mean/=(p-1);
    printf("SUM targ=%ld,%ld,%ld conif=%ld mean=%.1f\n",HP[targ[0]],HP[targ[1]],HP[targ[2]],HP[conif],mean); }
  return 0;
}
