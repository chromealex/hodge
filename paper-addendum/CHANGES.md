# Дополнение к статье Dwork (подано в manuscripta math., MAMA-S-26-00516): материал для ревизии

Поданный текст (`submissions/manuscripta-dwork/dwork-hodge-manuscripta.tex`) **не изменён**.

- `part-atlas.tex` — новая «Part III. All monomial components through the Fermat point» (§§14–15): определение мономиальной компоненты, лемма о замыкании c(L), таблица атласа d=3..12, Теорема 14.x (6≤d≤11: HC для очень общего члена каждой мономиальной компоненты; 123/0/39/3/18/0 компонент, 55428/0/27625/2020/38490/0 классов), доказательство механизмами F/FS (Hurwitz), J (Shioda–Katsura + Deligne–Mostow/McMullen + Shioda), PQ (αβ=R), Lemma R; Замечание о d=12 (471359/477469 классов, 151/180 компонент).
  Источник: paper3/monomial-atlas.tex, Theorem A; рецензент воспроизвёл числа (e332bdd, paper3_atlas_check.py); полнота перечисления подтверждена независимым перебором (atlas thread, main 3af1c19). Ошибка paper3 «P(L) automatically Galois stable» в дополнение НЕ перенесена.
- `intro-thmC.tex` — абзац и Теорема 1.4 во введение (перед «Explicit generators»). Старая Теорема 1.4 (явные образующие) становится 1.5 — ссылки через \ref, сдвиг автоматический.
- `bib-additions.tex` — Deligne–Mostow 1986, McMullen 2013.
- `build.sh` — предпросмотр `build/dwork-hodge-revised-preview.pdf` (18 стр.; pdflatex или tectonic). Неопределённых ссылок нет.

## При ревизии
1. Вставить три файла (как делает build.sh).
2. Аннотация, добавить: «We also show that the Hodge conjecture holds for the very general member of every monomial component of the Hodge locus through the Fermat point for 6 ≤ d ≤ 11.»
3. Приложение с кодом: добавить скрипты атласа (paper3/…, verification/proofs-review/paper3_atlas_check.py).
4. Если рецензент сочтёт статью перегруженной: Part III можно оставить отдельной статьёй (paper3), а в этой дать только Теорему 1.4 со ссылкой.
