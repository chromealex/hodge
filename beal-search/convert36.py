"""Model-aware conversion of supported absolute compact products to the tower."""
import argparse,json
from pathlib import Path
from convert32 import F,powers,parse

POLYS={'864a1':F[:-2]+[-1704,-792], '864b1':F, '864c1':F[:-2]+[-3456,960]}

def convert_model(model,path):
 out=parse(path,powers(POLYS[model]));out['model']=model;return out

def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('model',choices=POLYS);p.add_argument('input',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
 a.output.write_text(json.dumps(convert_model(a.model,a.input),indent=2)+'\n')
if __name__=='__main__':main()
