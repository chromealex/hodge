import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
import dispatch as D
import infinite_search as S


class TestPlanner(unittest.TestCase):
    def test_exact_tiles(self):
        for sig in [(3,4,5),(4,5,3),(3,5,4),(3,3,7)]:
            for n in (100,501,10000):
                for old in (0,10,99):
                    rs=S.rectangles(sig,n,old)
                    for cap in (None,2):
                        expected={(a,b) for l,h,j,k in rs for a in range(l,h+1) for b in range(j,k+1)}
                        seen=set();i=0
                        while (r:=S.tile_at(rs,7,i,cap)) is not None:
                            cells={(a,b) for a in range(r[0],r[1]+1) for b in range(r[2],r[3]+1)}
                            self.assertFalse(seen&cells);seen|=cells;i+=1
                            self.assertLessEqual(len(cells),7)
                        self.assertEqual(seen,expected)
                    k,i,j=S.axes(sig)
                    for a in range(1,D.iroot(n,sig[i])+1):
                        for b in range(1,D.iroot(n,sig[j])+1):
                            v,w=a**sig[i],b**sig[j]
                            rhs=v+w if k==2 else v if i==2 else w
                            missing=v+w if k==2 else v-w if i==2 else w-v
                            if old<rhs<=n and missing>0:
                                self.assertIn((a,b),expected)
    def test_growth(self):
        for sig in [(3,5,7),(3,181,211),(7,251,257)]:
            n=S.next_target(sig,0,10**9,1000,50,4000)
            self.assertGreater(n,0)
            m=S.next_target(sig,n,10**9,1000,50,4000)
            self.assertGreater(m,n)
        self.assertEqual(S.next_target((3,5,7),10**4,100,4,2,4),0)
    def test_state_checksum(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)/'state.json';s=S.fresh_state([(3,5,7)],{})
            S.persist(p,s);self.assertEqual(S.read_state(p),s)
            obj=D.load(p);obj['state']['windows']=1;D.atomic(p,obj)
            with self.assertRaises(ValueError):S.read_state(p)
    def test_high_exponent_positive_control(self):
        for binary in ('beal-big','beal-screen'):
            args=[str(ROOT/binary),'--ordered','--signature','509','509','5',
                  '--limit',str(10**1000),'--inner-start','64','--inner-end','64',
                  '--outer-start','64','--outer-end','64']
            r=json.loads(subprocess.check_output(args+['--allow-nonprimitive'],text=True))
            self.assertIn([64,64,2**611],r['hits'])
            r=json.loads(subprocess.check_output(args,text=True))
            self.assertFalse(r['hits'])
    def test_round_robin_resume(self):
        with tempfile.TemporaryDirectory() as td:
            path=Path(td)
            cmd=[sys.executable,str(ROOT/'infinite_search.py'),'--run-dir',str(path),
                 '--signature','3','5','7','--signature','3','7','11','--workers','2',
                 '--window-pairs','10','--shard-size','2','--start-height','2','--height-step','1',
                 '--max-height','4','--max-windows','3']
            for expected in (3,6):
                subprocess.run(cmd,check=True,capture_output=True,text=True)
                s=S.read_state(path/'infinite-state.json')
                self.assertEqual(s['windows'],expected)
            self.assertEqual(sum(v['bound']>0 for v in s['jobs'].values()),6)
    def test_import_audits_shards(self):
        with tempfile.TemporaryDirectory() as td:
            path=Path(td);sig=(3,5,7);n=10000;r=S.rectangles(sig,n,0)[0]
            w=dict(signature=list(sig),limit=str(n),inner_start=str(r[0]),inner_end=str(r[1]),
                   outer_start=str(r[2]),outer_end=str(r[3]),pairs=str(S.area(r)),prior_bound='0')
            D.atomic(path/'plan-test.json',dict(limit=str(n),max_window_pairs=str(S.area(r)),selected=[w]))
            cmd=[sys.executable,str(ROOT/'dispatch.py'),'--big','--ordered','--binary',str(ROOT/'beal-screen'),
                 '--signature',*map(str,sig),'--limit',str(n),'--run-dir',str(path/'job'),
                 '--shard-size','1','--workers','1']
            for k,v in zip(('inner-start','inner-end','outer-start','outer-end'),r):
                cmd+=['--'+k,str(v)]
            subprocess.run(cmd,check=True,capture_output=True,text=True)
            bounds={S.key(sig):0}
            self.assertEqual(S.import_campaign(path,bounds),[[S.key(sig),4]])
            self.assertEqual(bounds[S.key(sig)],n)
            f=path/'job/shard-000000.json';obj=D.load(f);obj['row']['root_checks']='999';D.atomic(f,obj)
            with self.assertRaises(ValueError):S.import_campaign(path,{S.key(sig):0})


if __name__=='__main__':
    unittest.main()
