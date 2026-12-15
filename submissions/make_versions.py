"""Build journal-submission copies of the papers (metadata, statements, journal formatting)."""
import re, sys, pathlib, subprocess
R = pathlib.Path(__file__).resolve().parent.parent
EMAIL = r"\email{chrome.alex@gmail.com}"
STAT_SPRINGER = r"""
\section*{Statements and Declarations}
\noindent\textbf{Competing interests.} The author has no competing interests to declare that are relevant to the content of this article.\\
\textbf{Funding.} No external funding was received for this work.\\
\textbf{Data and code availability.} All scripts used for the computations are publicly available in the repository \url{https://github.com/chromealex/hodge}.
"""
AI = r"""\textbf{Use of AI tools.} The computations, literature searches, parts of the text and independent re-checks of the proofs in this work were carried out with the assistance of an AI system (Claude, Anthropic). The scripts that reproduce all computations are publicly available in the repository cited above. The author takes full responsibility for the content of the manuscript.
"""
AI_ELS = r"""
\section*{Declaration of generative AI and AI-assisted technologies in the research and writing process}
\noindent During the preparation of this work the author used Claude (Anthropic) for computations, literature searches, drafting parts of the text and independent re-checks of the proofs. The scripts that reproduce all computations are publicly available in the repository cited above. The author takes full responsibility for the content of the publication.
"""
METHODS = r"""
\section*{Methods and use of AI tools}
\noindent The computations (descents, class group and unit computations, modular-form sieves, Chabauty--Coleman computations), the literature search, a first draft of the arguments and of the text, and independent re-checks of all proofs were carried out with the assistance of an AI system (VERSION) working under the author's direction. Every computation was re-done independently with separate code; all scripts are publicly available in the repository cited above. The author has checked the arguments and takes full responsibility for the content of the manuscript.
"""
STAT_PLAIN = r"""
\section*{Declarations}
\noindent The author has no competing interests to declare. No external funding was received for this work.
All scripts used for the computations are publicly available in the repository \url{https://github.com/chromealex/hodge}.
"""
P = {
 "manuscripta-dwork": dict(src="paper/dwork-hodge.tex", out="dwork-hodge-manuscripta",
   msc="14C30, 14C25, 14J70, 14D07",
   kw="Hodge conjecture, Fermat hypersurfaces, Dwork pencil, complete intersection cycles, Hodge loci", stat=STAT_SPRINGER),
 "expmath-sixfolds": dict(src="paper4/sixfolds.tex", out="sixfolds-expmath",
   msc="14C30, 14C25, 14J70, 14J45",
   kw="Hodge conjecture, Fermat sixfolds, Hodge loci, complete intersection cycles, Fano quotients", stat=STAT_PLAIN),
 # Ramanujan J desk-rejected 2026-12-10 (copy kept in submissions/ramanujan-guillera/); resubmission -> RNT
 "rnt-guillera": dict(src="paper5/guillera-hodge.tex", out="guillera-hodge-rnt",
   msc="14C30, 14C25, 11F41, 11G40, 14J32, 11F80",
   kw="Hodge conjecture, atypical Hodge classes, Dwork pencil, Asai L-functions, Deligne's conjecture, Calabi--Yau operators", stat=STAT_SPRINGER,
   ai_version="Claude Opus 5.5, Anthropic",
   subs=[("\\subsection*{Reproducibility}", "\\subsection*{Methods and use of AI tools}\nThe computations (period integrals, Frobenius traces, $L$-function evaluations, exact algebra), the literature searches, parts of the text and independent re-checks of the proofs were carried out with the assistance of an AI system (Claude Opus 5.5, Anthropic). All results were checked by independent scripts, which are listed below and are publicly available. The author takes full responsibility for the content of the manuscript.\n\n\\subsection*{Reproducibility}")]),
 "rcmp-k3": dict(src="paper7/ks-order3.tex", out="ks-order3-rcmp", raw=True,
   subs=[(r"\medskip" "\n" r"\noindent\textbf{R\'esum\'e}", r"%RESUME-START"),
         (r"\subsection*{Declaration of interests}" "\n" "The author declares no competing interests. No external funding was received.",
          r"\section*{Statements and Declarations}" "\n" r"\noindent\textbf{Competing interests.} The author has no competing interests to declare that are relevant to the content of this article.\\" "\n" r"\textbf{Funding.} No external funding was received for this work.\\" "\n" r"\textbf{Data and code availability.} The script \texttt{isogeny\_m30\_m31.py} is publicly available in the repository \url{https://github.com/chromealex/hodge} (folder \texttt{paper7})."),
         (r"\subsection*{Use of AI tools}", r"\subsection*{Methods and use of AI tools}")]),
 "geomded-weil": dict(src="paper8/nonsplit-weil.tex", out="nonsplit-weil-geomded",
   msc="14C30, 14K20, 14C25, 14H40, 11G10",
   kw="Hodge conjecture, abelian varieties of Weil type, Weil classes, cyclic covers, Fermat varieties", stat=STAT_SPRINGER,
   ai_version="Claude Opus 5.5, Anthropic",
   subs=[(r"\address{Zillion Whales LLC, Paphos, Cyprus}", r"\address{Zillion Whales LLC, Paphos, Cyprus}" "\n" r"\email{chrome.alex@gmail.com}"),
         ("The computations, the literature search and a first draft of the arguments were produced with the AI assistant Claude\nOpus 5.5 (Anthropic) working under the author's direction. Every finite statement is backed by the scripts above. The\nproofs are checked by a separate, independent run of the assistant acting as a strict referee, with its own code\n(the discriminant formula and the case $N=5$ are still under this check). The author takes full\nresponsibility for the content.",
          "The computations, the literature search and a first draft of the arguments were produced with the AI assistant Claude Opus 5.5 (Anthropic) working under the author's direction. Every finite statement is backed by the scripts listed above, which are publicly available. The proofs were re-checked independently, with separate code. The author takes full responsibility for the content."),
         ("$(1,4,13),(4,9,5),(7,10,1),(10,9,17),(13,16,7),(16,9,11)$ match", "$(1,4,13)$, $(4,9,5)$, $(7,10,1)$, $(10,9,17)$, $(13,16,7)$, $(16,9,11)$ match")]),
 "jnt-cm": dict(src="paper6/cm-fixed-point.tex", out="cm-fixed-point-jnt",
   msc="14J32, 11G15, 14D07, 32G20",
   kw="Calabi--Yau operators, complex multiplication, AESZ 258, Hodge conjecture, Schoen threefolds", stat=STAT_PLAIN, elsevier=True),
 # 2026-12-14: JNT desk-rejected v1; v2 (Fricke-Hadamard, Thm LB) -> Comm. Math. Phys. (Springer). Paper has its own Methods/AI section.
 "cmp-cm": dict(src="paper6/cm-fixed-point.tex", out="cm-fixed-point-cmp",
   msc="14J32, 14D07, 11G15, 14C30, 81T30",
   kw="Calabi--Yau operators, complex multiplication, attractor points, Hadamard products, Schoen threefolds, Hodge conjecture, Hecke characters", stat=STAT_SPRINGER, noai=True,
   subs=[(r"\address{Zillion Whales LLC, Paphos, Cyprus}", r"\address{Zillion Whales LLC, Paphos, Cyprus}" "\n" r"\email{chrome.alex@gmail.com}")]),
 "acta-beal": dict(src="BEAL", out="x3yq-2n-acta",
   msc="11D41, 11F80, 11G05, 11G30",
   kw="generalized Fermat equation, Beal conjecture, modular method, Frey curves, multi-Frey, Chabauty--Coleman method, descent", stat=STAT_PLAIN, acta=True),
 # 2026-12-11: Acta's author agreement restricts AI to non-research tasks -> user chose Monatshefte (Springer)
 "monatsh-beal": dict(src="BEAL", out="x3yq-2n-monatsh",
   msc="11D41, 11F80, 11G05, 11G30",
   kw="generalized Fermat equation, Beal conjecture, modular method, Frey curves, Chabauty--Coleman method", stat=STAT_SPRINGER, acta=True, layout=False,
   methods=True, ai_version="Claude Opus 5.5, Anthropic"),
  "mathcomp-beal-family": dict(src="BEALDZ3", out="x3y11-dz3-mcom",
   msc="11D41, 11G30, 11Y50, 11F80, 14H40",
   kw="generalized Fermat equation, Frey curves, Chabauty--Coleman method, cyclotomic descent, Jacobians of superelliptic curves, computer-assisted proof",
   stat=STAT_PLAIN, methods=True, ai_version="Claude Opus 5.5, Anthropic"),
  "ijnt-beal-family": dict(src="BEALDZ3", out="x3y11-dz3-ijnt", ijnt=True,
   msc="11D41, 11G30, 11Y50, 11F80, 14H40",
   kw="generalized Fermat equation, Frey curves, Chabauty--Coleman method, cyclotomic descent, Jacobians of superelliptic curves, computer-assisted proof",
   stat=STAT_PLAIN, methods=True, ai_version="Claude Opus 5.5, Anthropic"),
}

IJNT_ABS = r"""\begin{abstract}
We determine all solutions in nonzero pairwise coprime integers of
$A^3+B^{11}=D^sZ^3$ for $D\in\{2,3,5\}$ and $s\in\{1,2\}$: the only ones are
$\pm(1,1,1)$ for $A^3+B^{11}=2Z^3$ and $\pm(2,1,1)$ for $A^3+B^{11}=9Z^3$.
As a consequence, for $C=Dc^3$ with $D\in\{2,3,4,5,9,25\}$ the equation $A^3+B^{11}=C^r$ with $3\nmid r$ has only the solution $2^3+1^{11}=3^2$.
These equations of signature $(3,11,3)$ lie outside the scope of asymptotic results for $ax^3+by^3=z^n$.
A Frey curve and an order-$11$ character sieve on the cubic unit of $\Q(\sqrt[3]{D})$ reduce every solution to a rational point on a few explicit trace curves of genus $45$, each carrying a known point; we show that the classes left by the sieve are exactly those predicted by $S$-unit pseudo-solutions such as $1+1=2$, so the modular method alone cannot finish.
The Fermat quotient case $j=0$ is settled by a Coleman integration at $7$.
For $j\ne0$ we combine a cyclotomic $(1-\zeta_{11})$-descent on a genus-five quotient, local images at $11$ in three reduction regimes and a linear functional on simultaneous $11$-adic logarithms.
The proof is unconditional and computer-assisted; all computations are exact.
\end{abstract}"""
IJNT_AI = r"""\section*{Methods and use of AI tools}
\noindent An AI system (Claude Opus 5.5, Anthropic) was used substantially in the preparation of this manuscript, under the author's direction: for mathematical reasoning and proof development (drafting the arguments, which the author then checked), for the computations (descents, class group and unit computations, modular-form sieves, Chabauty--Coleman computations), for the literature search, for writing and language editing, and for independent re-checks of all proofs. Every computation was re-done independently with separately written code; all scripts are publicly available in the repository cited above. The author has checked the arguments and takes full responsibility for the content of the manuscript."""
def ijnt_fix(t):
    t = re.sub(r"\\begin\{abstract\}.*?\\end\{abstract\}", lambda m: IJNT_ABS, t, count=1, flags=re.S)
    t = re.sub(r"\\section\*\{Methods and use of AI tools\}\n\\noindent .*?\n\n", lambda m: IJNT_AI + "\n\n", t, count=1, flags=re.S)
    t = t.replace(r"\begin{document}", "\\usepackage{setspace}\\doublespacing\n\\begin{document}", 1)
    bib = re.search(r"\\begin\{thebibliography\}\{99\}\n(.*?)\\end\{thebibliography\}", t, re.S)
    items = [i.strip() for i in re.findall(r"(\\bibitem\{[^}]*\}.*?)(?=\\bibitem|\Z)", bib.group(1), re.S)]
    def k(i):
        m = re.match(r"\\bibitem\{[^}]*\}\s*(.*)", i, re.S).group(1)
        m = re.sub(r"\\emph.*","",m).replace("The PARI~Group","PARI")
        m = re.sub(r"[A-Z]\.(~|\s|-)?","",m); m = re.sub(r"[^A-Za-z ,]","",m)
        return m.strip().lower()
    items.sort(key=k)
    return t[:bib.start(1)] + "\n".join(items) + "\n" + t[bib.end(1):]

def build(key, d):
    if d["src"] == "BEALDZ3":
        t = subprocess.run(["git","-C",str(R),"show","origin/feature/beal-search:beal-search/paper/x3y11-dz3.tex"],capture_output=True,text=True,check=True).stdout
    elif d["src"] == "BEAL":
        t = subprocess.run(["git","-C",str(R),"show","origin/feature/beal-search:beal-search/paper/x3yq-2n.tex"],capture_output=True,text=True,check=True).stdout
    else:
        t = (R/d["src"]).read_text()
    if d.get("raw"):
        for a,b in d.get("subs",[]):
            assert a in t, (key,a); t = t.replace(a,b)
        if "%RESUME-START" in t:
            i = t.index("%RESUME-START"); j = t.index("\\section{Introduction}", i)
            t = t[:i] + t[j:]
        return t
    for a,b in d.get("subs",[]):
        assert a in t, (key,a); t = t.replace(a,b)
    t = t.replace(r"\address{Zillion Whales LLC}", r"\address{Zillion Whales LLC, Paphos, Cyprus}"+"\n"+EMAIL, 1)
    t = re.sub(r"\\date\{[^}]*\}", r"\\date{}", t, count=1) if "DRAFT" in t or r"\today" in t else t
    meta = "\\subjclass[2020]{%s}\n\\keywords{%s}\n" % (d["msc"], d["kw"])
    t = t.replace(r"\begin{document}", meta + r"\begin{document}", 1)
    ai = AI.replace("(Claude, Anthropic)", "(%s)" % d["ai_version"]) if d.get("ai_version") else AI
    stat = d["stat"] + (AI_ELS if d.get("elsevier") else "\n\\smallskip\n\\noindent " + ai)
    if d.get("noai"):
        stat = d["stat"]
    if d.get("methods"):
        stat = d["stat"] + METHODS.replace("VERSION", d["ai_version"])
    t = t.replace(r"\begin{thebibliography}", stat + "\n" + r"\begin{thebibliography}", 1)
    if r"\usepackage{hyperref}" not in t and "hyperref" not in t:
        t = t.replace(r"\begin{document}", "\\usepackage[hidelinks]{hyperref}\n\\begin{document}",1)
    if d.get("acta"):
      if d.get("layout", True):
        t = t.replace(r"\documentclass[11pt]{amsart}", r"\documentclass[12pt]{amsart}", 1)
        t = t.replace(r"\usepackage[margin=1in]{geometry}", r"\usepackage[textwidth=13.5cm,textheight=21cm]{geometry}", 1)
      if True:
        t = t.replace(r"For signature $(3,5,r)$ the case $r=7$ has partial results by Dahmen and Siksek \cite{DS}, and",
                      r"For signature $(3,5,7)$ a computer-assisted proof that there are no primitive solutions has recently been announced by Chocian \cite{Ch}, and")
        t = t.replace("\\[\nT^3-2\\equiv(T+3)(T^2-3T+9),\\qquad T^5-2\\equiv(T+8)(T^2+10T+6)(T^2+11T+6)\\pmod{29}.\n\\]",
                      "\\begin{gather*}\nT^3-2\\equiv(T+3)(T^2-3T+9)\\pmod{29},\\\\\nT^5-2\\equiv(T+8)(T^2+10T+6)(T^2+11T+6)\\pmod{29}.\n\\end{gather*}")
        t = t.replace("\\begin{document}", "\\usepackage{xurl}\n\\begin{document}\n\\sloppy", 1)
        # alphabetical bibliography, DOIs where known
        bib = re.search(r"\\begin\{thebibliography\}\{99\}\n(.*?)\\end\{thebibliography\}", t, re.S)
        items = re.findall(r"(\\bibitem\{[^}]*\}.*?)(?=\\bibitem|\Z)", bib.group(1), re.S)
        items = [i.strip() for i in items if not i.startswith(r"\bibitem{DS}")]
        items.append(r"\bibitem{Ch} P.~Chocian, \emph{The primitive generalized Fermat equation $x^3+y^5=z^7$: a computer-assisted proof}, preprint, arXiv:2609.26996 (2026).")
        def key_(i):
            m = re.match(r"\\bibitem\{[^}]*\}\s*(.*)", i, re.S).group(1)
            m = re.sub(r"\\emph.*","",m); m = m.replace("The PARI~Group","PARI")
            m = re.sub(r"[A-Z]\.(~|\s)?","",m); m = re.sub(r"[^A-Za-z ,]","",m)
            return m.strip().lower()
        items.sort(key=key_)
        t = t[:bib.start(1)] + "\n".join(items) + "\n" + t[bib.end(1):]
    if d.get("ijnt"):
        t = ijnt_fix(t)
    assert "check exact" not in t, key
    return t
if __name__ == "__main__":
    out = R/"submissions"
    keys = sys.argv[1:] or list(P)
    for k,d in P.items():
        if k not in keys: continue
        (out/k).mkdir(exist_ok=True)
        (out/k/(d["out"]+".tex")).write_text(build(k,d))
        print("wrote", k)
