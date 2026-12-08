#!/usr/bin/env python3
"""Round-robin, exact, resumable Beal search. No Node dependency."""
import argparse
import hashlib
import json
import math
from pathlib import Path
import subprocess
import sys
import fcntl
import dispatch as D

HOME = Path(__file__).resolve().parent
DEFAULT = [
    (3,4,13),(3,5,7),(3,5,11),(4,5,7),(3,7,11),(3,7,13),(3,11,13),
    (3,17,19),(5,19,23),(3,17,23),(3,19,23),(3,19,29),(3,23,29),
    (3,23,31),(3,29,31),(5,29,31),(7,29,31),(3,31,37),(5,31,37),
    (3,37,41),(3,37,43),(3,41,43),(3,41,47),(3,41,53),(3,43,47),
    (5,41,47),(7,41,47),(3,47,53),(5,47,53),(7,47,53),(3,53,59),
    (3,59,61),(3,61,67),(3,181,211),(3,191,223),(3,199,227),
    (3,211,239),(3,223,251),(5,191,223),(7,199,227),(3,251,257),
    (3,293,307),(5,251,257),(7,251,257),(3,509,521)]


def require(ok, message):
    if not ok:
        raise ValueError(message)


def normalized(e):
    return e == 4 or (3 <= e <= 1021 and e % 2 and
                      all(e % p for p in range(3, math.isqrt(e)+1, 2)))


def key(sig):
    return ','.join(map(str, sig))


def axes(sig):
    return sorted(range(3), key=lambda i: (sig[i], i))


def area(r):
    return (r[1]-r[0]+1)*(r[3]-r[2]+1)


def rectangles(sig, n, old):
    if n <= old:
        return []
    k,i,j = axes(sig)
    u,v = D.iroot(n,sig[i]),D.iroot(n,sig[j])
    if not old:
        return [(1,u,1,v)]
    b = old//2 if k == 2 else old
    x,y = D.iroot(b,sig[i]),D.iroot(b,sig[j])
    return [r for r in [(x+1,u,1,v),(1,x,y+1,v)]
            if r[0]<=r[1] and r[2]<=r[3]]


def tiling(r, pairs, outer_cap=None):
    a,b,c,d=r
    w=min(b-a+1,pairs)
    h=max(1,pairs//w)
    if outer_cap is not None:
        h=min(h,outer_cap)
    return w,h,(b-a+w)//w,(d-c+h)//h


def tile_at(rs, pairs, index, outer_cap=None):
    """Index a tiling without ever materializing the list."""
    for r in rs:
        w,h,nx,ny=tiling(r,pairs,outer_cap)
        if index>=nx*ny:
            index-=nx*ny
            continue
        i,j=divmod(index,ny)
        a,b,c,d=r
        return (a+i*w,min(b,a+(i+1)*w-1),c+j*h,min(d,c+(j+1)*h-1))
    return None


def height(n):
    if n == 0:
        return 0
    return len(str(n))-1


def next_target(sig, old, pairs, start, step, cap):
    lo=height(old)+1 if old else 1
    hi=min(cap,height(old)+step if old else start)
    if lo>hi:
        return 0
    first=lo
    while lo<=hi:
        m=(lo+hi)//2
        if sum(map(area,rectangles(sig,10**m,old)))<=4*pairs:
            lo=m+1
        else:
            hi=m-1
    # If even one decade exceeds budget, tile it and rotate to other signatures.
    return 10**max(first,hi)


def job_spec(sig, limit, r):
    return (tuple(sig),int(limit),tuple(map(int,r)))


def spec_key(spec):
    require(spec.get('schema')==2 and spec.get('arithmetic')=='cpp_int'
            and spec.get('primitive_only') is True and spec.get('plain') is False
            and len(spec['signatures'])==1,'unsupported old manifest')
    w=spec['window']
    return job_spec(spec['signatures'][0],spec['limit'],
                    [w[k] for k in ('inner_start','inner_end','outer_start','outer_end')])


def audit_window(directory, manifest):
    spec=manifest['spec']
    sig,n,r=spec_key(spec)
    il,ih,ol,oh=r
    k,i,j=axes(sig)
    imax,jmax=D.iroot(n,sig[i]),D.iroot(n,sig[j])
    require(1<=il<=ih<=imax and 1<=ol<=oh<=jmax,'old window outside bounds')
    shard=spec['shard_size']
    require(type(shard) is int and shard>0,'old shard size')
    total=(oh-ol+shard)//shard
    require(total<=D.MAX_SHARDS,'old shard count')
    jobs=[dict(signature=list(sig),missing_index=k,inner_index=i,outer_index=j,
               inner_max=imax,outer_max=jmax,inner_start=il,inner_end=ih,
               outer_start=a,outer_end=min(oh,a+shard-1))
          for a in range(ol,oh+1,shard)]
    require(manifest==dict(spec=spec,plan_sha256=D.digest(jobs),shards=total),
            'old manifest mismatch')
    paths=list(directory.glob('shard-*.json'))
    if len(paths)<total:
        return False
    require(len(paths)==total,'unexpected old shards')
    for index,job in enumerate(jobs):
        envelope=D.load(directory/f'shard-{index:06d}.json')
        row=envelope['row']
        require(envelope==dict(identity=D.digest(manifest),index=index,row=row,
                               sha256=D.digest(row)),'old checkpoint checksum')
        D.check(row,spec,job)
        require(row.get('screen',{}).get('mode','cpu') in ('cpu','audit'),
                'old unchecked GPU mode cannot seed coverage')
        require(not row['hits'],'old campaign contains a hit; investigate before importing')
    return True


def import_campaign(path, bounds):
    """Only promote an orientation when every expected residual tile is audited."""
    path=path.resolve(strict=True)
    manifests={}
    for file in sorted(path.glob('*/manifest.json')):
        m=D.load(file)
        try:
            k=spec_key(m['spec'])
        except (ValueError,KeyError,TypeError):
            continue
        manifests.setdefault(k,[]).append((file.parent,m))
    promoted=[]
    plans=sorted((D.load(p) for p in path.glob('plan-*.json')),key=lambda p:int(p['limit']))
    require(plans,'no campaign plans in '+str(path))
    for plan in plans:
        n=int(plan['limit']);pairs=int(plan['max_window_pairs'])
        require(pairs>0 and n>=1,'invalid campaign plan')
        groups={}
        for w in plan['selected']:
            sig=tuple(w['signature'])
            r=tuple(int(w[k]) for k in ('inner_start','inner_end','outer_start','outer_end'))
            require(int(w['limit'])==n and int(w['pairs'])==area(r),'invalid historical window')
            groups.setdefault(sig,[]).append((int(w['prior_bound']),r))
        for sig,ws in groups.items():
            if key(sig) not in bounds or bounds[key(sig)]>=n:
                continue
            old=ws[0][0]
            if old>bounds[key(sig)]:
                continue  # historical prerequisite not established
            require(all(b==old for b,_ in ws),'mixed prior bounds')
            rs=rectangles(sig,n,old)
            nt=sum(tiling(r,pairs)[2]*tiling(r,pairs)[3] for r in rs)
            require(nt==len(ws) and nt<=100000,'historical plan incomplete')
            expected={tile_at(rs,pairs,i) for i in range(nt)}
            require(expected=={r for _,r in ws} and len(expected)==len(ws),'historical tiling mismatch')
            ok=True
            for _,r in ws:
                candidates=manifests.get(job_spec(sig,n,r),[])
                if not any(audit_window(d,m) for d,m in candidates):
                    ok=False;break
            if ok:
                bounds[key(sig)]=n
                promoted.append([key(sig),height(n)])
    return promoted


def fresh_state(sigs, config):
    return dict(schema=1,config=config,cursor=0,windows=0,pairs=0,
                jobs={key(s):dict(bound=0,target=0,tile=0) for s in sigs},
                imports=[],counterexample=None,counters={k:0 for k in D.COUNTERS})


def persist(path,state):
    D.atomic(path,dict(state=state,sha256=D.digest(state)))


def read_state(path):
    o=D.load(path)
    require(o['sha256']==D.digest(o['state']),'scheduler state checksum')
    return o['state']


def run(args):
    sigs=D.orientations([tuple(s) for s in (args.signature or DEFAULT)],False)
    require(all(all(normalized(e) for e in s) and len(set(s))>1 for s in sigs),
            'use normalized nonconstant exponent triples <=1021')
    root=args.run_dir.resolve()
    root.mkdir(parents=True,exist_ok=True)
    state_path=root/'infinite-state.json'
    if args.status:
        state=read_state(state_path)
        print(json.dumps(dict(windows=state['windows'],pairs=str(state['pairs']),
                              coverage={k:height(v['bound']) for k,v in state['jobs'].items()},
                              imports=state['imports'],counterexample=state['counterexample'],
                              counters={k:str(v) for k,v in state['counters'].items()},
                              active={k:dict(height=height(v['target']),tile=v['tile']) for k,v in state['jobs'].items() if v['target']}),indent=2))
        return 0
    binary=args.binary.resolve(strict=True)
    binary_hash=hashlib.sha256(binary.read_bytes()).hexdigest()
    config=dict(binary_sha256=binary_hash,signatures=[list(s) for s in sigs],
                pairs=args.window_pairs,shard_size=args.shard_size,
                start_height=args.start_height,height_step=args.height_step)
    with (root/'.infinite.lock').open('a') as lock:
        fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
        state=read_state(state_path) if state_path.exists() else fresh_state(sigs,config)
        require(state['config']==config,'state configuration changed; use original binary/options or new directory')
        if state['counterexample']:
            print('COUNTEREXAMPLE_CANDIDATE',flush=True)
            return 10
        if args.trust_local_reports and 'repository-reports' not in state['imports']:
            require(state['windows']==0,'seed reports before starting work')
            for r in D.load(HOME/'coverage-catalog.json')['records']:
                k=key(r['signature'])
                if r['kind']=='local_complete_report' and k in state['jobs']:
                    state['jobs'][k]['bound']=max(state['jobs'][k]['bound'],int(r['limit']))
            state['imports'].append('repository-reports')
            persist(state_path,state)
        for directory in args.import_run:
            name=str(directory.resolve())
            if name in state['imports']:
                continue
            require(state['windows']==0,'import historical campaigns before starting work')
            bounds={k:v['bound'] for k,v in state['jobs'].items()}
            promoted=import_campaign(directory,bounds)
            for k,n in bounds.items():
                state['jobs'][k]['bound']=n
            state['imports'].append(name)
            persist(state_path,state)
            print(json.dumps(dict(imported=name,promoted=promoted)),flush=True)
        persist(state_path,state)
        done=0
        while args.max_windows is None or done<args.max_windows:
            eligible=False
            for _ in sigs:
                index=state['cursor']%len(sigs)
                sig=sigs[index];s=state['jobs'][key(sig)]
                if s['target'] or height(s['bound'])<args.max_height:
                    eligible=True;break
                state['cursor']=(index+1)%len(sigs)
            if not eligible:
                print('HEIGHT_CAP_REACHED',flush=True)
                return 0
            if not s['target']:
                s['target']=next_target(sig,s['bound'],args.window_pairs,args.start_height,
                                         args.height_step,args.max_height)
                s['tile']=0
            rs=rectangles(sig,s['target'],s['bound'])
            cap=D.MAX_SHARDS*args.shard_size
            r=tile_at(rs,args.window_pairs,s['tile'],cap)
            if r is None:
                # No new base pair is possible at this height; the prior bound covers it.
                s.update(bound=s['target'],target=0,tile=0)
                state['cursor']=(index+1)%len(sigs)
                persist(state_path,state)
                continue
            identity=D.digest([list(sig),s['target'],list(r),binary_hash,args.shard_size])
            directory=root/'windows'/identity
            cmd=[sys.executable,str(HOME/'dispatch.py'),'--big','--ordered',
                 '--binary',str(binary),'--signature',*map(str,sig),'--limit',str(s['target']),
                 '--run-dir',str(directory),'--workers',str(args.workers),
                 '--shard-size',str(args.shard_size)]
            for k,v in zip(('inner-start','inner-end','outer-start','outer-end'),r):
                cmd+=['--'+k,str(v)]
            persist(state_path,state)
            print(json.dumps(dict(signature=sig,height=height(s['target']),tile=s['tile'],
                                  pairs=str(area(r)),window=identity)),flush=True)
            result=subprocess.run(cmd)
            require(result.returncode==0,'dispatcher stopped; rerun to resume (code '+str(result.returncode)+')')
            summary=D.load(directory/'summary.json')
            require(hashlib.sha256(binary.read_bytes()).hexdigest()==binary_hash,'binary changed during campaign')
            require(summary['status']=='COMPLETE' and summary['coverage']=='WINDOW'
                    and summary['shards_total']==summary['shards_complete']
                    and int(summary['counters']['pair_space'])==area(r)
                    and spec_key(summary['spec'])==job_spec(sig,s['target'],r)
                    and summary['spec']['binary_sha256']==binary_hash,'incomplete window')
            if summary['counterexamples']:
                state['counterexample']=summary['counterexamples']
                D.atomic(root/'counterexample.json',summary)
                persist(state_path,state)
                print('COUNTEREXAMPLE_CANDIDATE',flush=True)
                return 10
            require(not summary['hits'],'unexpected diagnostic hit')
            s['tile']+=1
            if tile_at(rs,args.window_pairs,s['tile'],cap) is None:
                s.update(bound=s['target'],target=0,tile=0)
            state['cursor']=(index+1)%len(sigs)
            state['windows']+=1;state['pairs']+=area(r);done+=1
            for k in D.COUNTERS:
                state['counters'][k]+=int(summary['counters'][k])
            persist(state_path,state)
        print('WINDOW_BUDGET_COMPLETE',flush=True)
        return 0


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--run-dir',type=Path,required=True)
    p.add_argument('--binary',type=Path,default=HOME/'beal-screen')
    p.add_argument('--signature',type=int,nargs=3,action='append')
    p.add_argument('--workers',type=int,default=16)
    p.add_argument('--window-pairs',type=int,default=10**9)
    p.add_argument('--shard-size',type=int,default=64)
    p.add_argument('--start-height',type=int,default=1000)
    p.add_argument('--height-step',type=int,default=50)
    p.add_argument('--max-height',type=int,default=4000)
    p.add_argument('--max-windows',type=int)
    p.add_argument('--import-run',type=Path,action='append',default=[])
    p.add_argument('--trust-local-reports',action='store_true')
    p.add_argument('--status',action='store_true')
    a=p.parse_args()
    require(min(a.workers,a.window_pairs,a.shard_size,a.start_height,a.height_step,a.max_height)>0
            and a.max_height<=4000 and (a.max_windows is None or a.max_windows>=0),'invalid limits')
    return run(a)


if __name__=='__main__':
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        print('Interrupted; rerun to resume.',file=sys.stderr)
        sys.exit(130)
    except (OSError,ValueError,KeyError,TypeError) as e:
        print('infinite search: '+str(e),file=sys.stderr)
        sys.exit(2)
