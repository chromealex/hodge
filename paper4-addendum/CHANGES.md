# Дополнение к paper4 (секстики/квартики-шестимерники, подано в Experimental Mathematics, ID 266616738)

Поданный текст (`submissions/expmath-sixfolds/sixfolds-expmath.tex`) **не изменён**.

- `sec-eightfolds.tex` — новый раздел «Quartic eightfolds» перед «Scope»: Теорема (697/697 компонент, 895513 классов, HC для каждого гладкого члена) тем же ПП-методом (Kloosterman Thm 4.14 при k=4, формула произведения опор). Источник: verification/new-atlases/PROOFS.md NA-2/NA-3; рецензент: числа воспроизведены своим кодом (main a0f367c, proofs-review/quartic8_ci_recount.py). Оговорка: сам перебор атласа NA-1 (697 компонент) рецензентом заново не делался — в тексте сказано «computed by the closure algorithm».
- В абзаце «Use of AI tools» T&F требует версию модели: «Claude, Anthropic» → «Claude Opus 5.5, Anthropic» (build.sh делает замену).
- `build.sh` — предпросмотр `build/sixfolds-revised-preview.pdf` (15 стр., ссылок без определения нет).

## При ревизии
1. Вставить раздел; в аннотацию и введение — одно предложение про квартики-восьмимерники (895513 классов).
2. Заменить строку про ИИ (обязательно для T&F).
3. Скрипты verification/new-atlases/* и proofs-review/quartic8_ci_recount.py — в дополнительные материалы.
4. Имя: профиль T&F «Alex Silaev», в статье «Aleksandr» — согласовать.
