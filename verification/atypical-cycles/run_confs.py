import sys, subprocess
from concurrent.futures import ThreadPoolExecutor
def job(line):
    s=line.split(' ',1)[1]; s=s[:s.index(']]')+2]
    try:
        r=subprocess.run(['python3','-c','import loc2;loc2.runlit(%r)'%s],capture_output=True,text=True,timeout=int(sys.argv[2]))
        return r.stdout+r.stderr[-300:]
    except subprocess.TimeoutExpired: return '== P5 '+s+' TIMEOUT\n'
lines=[l for l in open(sys.argv[1]) if l.strip()]
with ThreadPoolExecutor(3) as ex:
    for out in ex.map(job,lines): print(out,flush=True)
