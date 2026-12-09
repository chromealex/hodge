// All-psi scan of rational curves in Z° = {u in G_m^6: sum u = 1, prod u = cval}, cval = (6 psi)^-6.
// Curve: u_i = c_i P_i(t) / (c_6 P_6(t)), P = monic products of (t - t_j)^{e_j}, support points t_j in {0,1,inf,tau}.
// For each type (stdin lines "k m.. | b0 ; b1 ; ... ; b5"), histogram of cval over all F_p solutions.
// Output per type: total, mean, values at targets, top outliers.  usage: rc_scan p D maxsol < types
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
typedef int64_t ll; static ll p;
static ll md(ll a){a%=p;return a<0?a+p:a;}
static ll pw(ll a,ll e){ll r=1;a=md(a);while(e){if(e&1)r=r*a%p;a=a*a%p;e>>=1;}return r;}
static ll inv(ll a){return pw(a,p-2);}
int D,K; int m[8]; int b[6][8];
static void poly_of(int *e, ll *pts, ll *out){ // out[0..D] coeffs, product over finite points
  for(int i=0;i<=D;i++) out[i]=0; out[0]=1; int deg=0;
  for(int j=0;j<K;j++){ if(pts[j]<0) continue; for(int r=0;r<e[j];r++){ // multiply by (t - pts[j])
      for(int i=deg+1;i>=0;i--){ ll v=(i>0?out[i-1]:0) - pts[j]*out[i]; out[i]=md(v);} deg++; } }
}
int main(int argc,char**argv){
  p=atoll(argv[1]); D=atoi(argv[2]); ll maxsol=atoll(argv[3]);
  ll targ[3]; // c = 10^-6, -(8)^-6, -(80^3 6^6)^-1
  targ[0]=inv(pw(10,6)); targ[1]=md(-inv(pw(8,6))); targ[2]=md(-inv(pw(80,3)*pw(6,6)%p));
  ll conif=inv(pw(6,6));
  ll *H=calloc(p,sizeof(ll)); ll *Hall=calloc(p,sizeof(ll));
  char line[4096]; int tno=0;
  while(fgets(line,sizeof line,stdin)){
    tno++; char *s=line; K=strtol(s,&s,10); for(int j=0;j<K;j++) m[j]=strtol(s,&s,10);
    s=strchr(s,'|')+1; for(int i=0;i<6;i++){ for(int j=0;j<K;j++) b[i][j]=strtol(s,&s,10); if(i<5) s=strchr(s,';')+1; }
    memset(H,0,p*sizeof(ll)); ll tot=0; int skipped=0;
    ll ntau = (K==4)? p-2 : 1;
    for(ll ti=0; ti<ntau && !skipped; ti++){
      ll pts[4]={0,1,-1,ti+2}; // index 2 = infinity
      ll M[8][8]; ll col[8];
      for(int i=0;i<7;i++){ poly_of(i<6?b[i]:m, pts, col); for(int r=0;r<=D;r++) M[r][i]= (i<6)? col[r] : md(-col[r]); }
      // kernel of (D+1)x7 matrix
      int rows=D+1, piv[8], np=0; int pc[8]; for(int i=0;i<7;i++) pc[i]=-1;
      for(int c=0;c<7 && np<rows;c++){ int pr=-1; for(int r=np;r<rows;r++) if(M[r][c]){pr=r;break;} if(pr<0) continue;
        for(int q=0;q<7;q++){ll t=M[np][q];M[np][q]=M[pr][q];M[pr][q]=t;} ll iv=inv(M[np][c]); for(int q=0;q<7;q++) M[np][q]=M[np][q]*iv%p;
        for(int r=0;r<rows;r++) if(r!=np && M[r][c]){ ll f=M[r][c]; for(int q=0;q<7;q++) M[r][q]=md(M[r][q]-f*M[np][q]); }
        pc[c]=np; piv[np++]=c; }
      int fr[8], nf=0; for(int c=0;c<7;c++) if(pc[c]<0) fr[nf++]=c;
      if(nf==0) continue;
      ll cnt=1; for(int q=1;q<nf;q++) cnt*=p; // projective: first free coord =1 normalised over all patterns approx: enumerate affine nf-1 with leading 1, plus lower strata ignored
      if(cnt*ntau>maxsol){ skipped=1; break; }
      ll fv[8];
      for(ll idx=0; idx<cnt; idx++){
        ll r=idx; fv[0]=1; for(int q=1;q<nf;q++){fv[q]=r%p;r/=p;}
        ll c[7]; for(int q=0;q<7;q++) c[q]=0; for(int q=0;q<nf;q++) c[fr[q]]=fv[q];
        for(int c2=0;c2<7;c2++) if(pc[c2]>=0){ ll v=0; for(int q=0;q<nf;q++) v+=M[pc[c2]][fr[q]]*fv[q]; c[c2]=md(-v); }
        int z=0; for(int q=0;q<7;q++) if(!c[q]) z=1; if(z) continue;
        ll num=1; for(int q=0;q<6;q++) num=num*c[q]%p; ll cv=num*inv(pw(c[6],6))%p;
        H[cv]++; tot++;
      }
    }
    if(skipped){ printf("T%d SKIP\n",tno); continue; }
    if(tot==0){ printf("T%d EMPTY\n",tno); continue; }
    double mean=(double)tot/(p-1);
    for(ll c=1;c<p;c++) Hall[c]+=H[c];
    // top 3 outliers
    ll best[3]={0,0,0}; for(ll c=1;c<p;c++){ for(int q=0;q<3;q++) if(H[c]>H[best[q]] ){ for(int z=2;z>q;z--) best[z]=best[z-1]; best[q]=c; break; } }
    double var=0; for(ll c=1;c<p;c++){ double d=H[c]-mean; var+=d*d; } double sd=var>0? __builtin_sqrt(var/(p-1)) : 1;
    int rk[4]; ll tv[4]={targ[0],targ[1],targ[2],conif}; for(int q=0;q<4;q++){ rk[q]=0; for(ll c=1;c<p;c++) if(H[c]>H[tv[q]]) rk[q]++; }
    printf("T%d tot=%ld mean=%.2f sd=%.2f z=%.1f,%.1f,%.1f,%.1f rank=%d,%d,%d,%d top=",tno,tot,mean,sd,(H[targ[0]]-mean)/sd,(H[targ[1]]-mean)/sd,(H[targ[2]]-mean)/sd,(H[conif]-mean)/sd,rk[0],rk[1],rk[2],rk[3]);
    for(int q=0;q<3;q++) printf(" %ld:%ld",best[q],H[best[q]]); printf("\n");
  }
  printf("ALL targ=%ld,%ld,%ld conif=%ld\n",Hall[targ[0]],Hall[targ[1]],Hall[targ[2]],Hall[conif]);
  ll best=1; double mean=0; for(ll c=1;c<p;c++){ mean+=Hall[c]; if(Hall[c]>Hall[best]) best=c;} mean/=(p-1);
  printf("ALL mean=%.1f max at %ld: %ld\n",mean,best,Hall[best]);
  return 0;
}
