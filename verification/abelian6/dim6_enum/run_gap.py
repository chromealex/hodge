import subprocess, json, sys
def galois_sets(sizes):
    script = open(__file__.replace('run_gap.py', 'galois_sets.g')).read()
    script += f'r := Enum({list(sizes)});;\nPrint("JSON", r, "\\n");\nQUIT;\n'
    out = subprocess.run(['gap', '-q', '-b'], input=script, capture_output=True, text=True).stdout
    txt = out[out.index('JSON') + 4:].replace('\n', '').replace('\\', '')
    return json.loads(txt.replace(' ', ''))
if __name__ == '__main__':
    s = list(map(int, sys.argv[1:])); r = galois_sets(s); print(len(r))
