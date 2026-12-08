# HANDOFF-30 — complete local image data for 864b1

## Delivered
- PROOF-30.md: sextic Eisenstein construction, degree-twelve
  local field, complete cube coordinates, seven certified
  witnesses and global support refinement.
- derive30.py and proof-local30.py: exact Python generator.
- results/local30-summary.json: actual rows, RREF, coordinate
  conventions, witness and precision data, full-output hashes.

## Executed verification
Python in the Linux container at 3^30 and 3^34, both rank
seven with identical rows. Ten x trials, ten accepted roots,
eighteen usable evaluations, 38 character controls. Hensel
checks including omega, s, and projection of y to k passed.
All 2187 linear combinations enumerated, with zero valuation
coordinate. Git hashes match the executed files and summary.
No second independent field-arithmetic engine was run.

## Reproduction
From beal-search/:
```sh
python3 proof-local30.py 4 30 > /tmp/local30.json
python3 proof-local30.py 4 34 > /tmp/local30-replay.json
shasum -a 256 /tmp/local30.json /tmp/local30-replay.json
```
Compare with certificateSha256 in results/local30-summary.json
(keys local.json and replay.json). Do not use Python -O.
The full JSONs include the local polynomial and point witnesses.

## Next
All required local basis dimensions for 864b1 are complete.
Use only the two M places and four L places above the
degree-two K place at 3 for the global support. Construct
certified relative S-class and S-unit data; evaluate the global
generators in the local coordinate systems of PROOF-27–30,
checking the matching prime and embedding conventions.
Intersect the resulting global image with the computed local
spaces. No unconditional upper bound of six on the Selmer
dimension yet. If Mac BNF is unfinished, work on the other
models or on rigorous global arithmetic alternatives.
Do not restart the user's Mac computation just for this stage.
No Beal case eliminated, search engine and checkpoints untouched.
