# Дополнение к paper6 (AESZ 258, подано в JNT): что внести при доработке после рецензии

Поданный текст (`submissions/jnt-cm/cm-fixed-point-jnt.tex`) **не изменён**. Эта папка — материал для ревизии.

- `sec-tate.tex` — новый §7 «The Tate conjecture for X̂×X̂ and the full Hodge conjecture». Вставляется перед «Conclusion». Содержание: Лемма 7.1 (список End_Hdg(V)), Предложение 7.2 (End = K ⇒ HC), таблица множителей Эйлера, Теорема 7.4 (гипотеза Тейта, безусловно), Теорема 7.5 (HC ⇔ V не CM ⇔ абсолютная ходжевость). Источник: verification/aesz258-full-hc/PROOFS.md (FH-1..4), рецензент: ВЕРНО (76197da).
- `bib-additions.tex` — Faltings 1983, Henniart 1982, Serre 1968, Waldschmidt 1981, André 1996.
- `build.sh` — собирает предпросмотр `build/cm-fixed-point-revised-preview.pdf` (поданный текст + вставка; нужен tectonic).

## Список правок к ревизии

1. Вставить `sec-tate.tex` как §7 и `bib-additions.tex` в библиографию.
2. **Замечание 6.2(1)** заменить ссылкой: «The question whether ω and B span all Hodge classes is settled in §7 up to a transcendence statement: see Theorems 7.4 and 7.5». Последнюю фразу «We do not prove this here» убрать.
3. **Аннотация**, добавить в конец: «We also prove the Tate conjecture for X̂×X̂ at this point, and show that the full Hodge conjecture for X̂×X̂ is equivalent to V not being of CM type, equivalently to the absolute Hodge conjecture for X̂×X̂.»
4. **Введение**, последний абзац: одно предложение о §7 (Тейт безусловно, HC ⇔ не-CM).
5. **Conclusion**: одно предложение о Теоремах 7.4–7.5 и открытой трансцендентности (z* не CM-точка V).
6. Код: в репозиторий/дополнительные материалы добавить `verification/aesz258-full-hc/trace258.c`, `euler.py`, `EULER-258.txt` (точные множители Эйлера). В тексте §7 они не названы; при желании добавить сноску рядом с `geometry_258.py`.
7. Проверить нумерацию: в предпросмотре §7 — новые номера 7.1–7.6, старые ссылки не сдвигаются (раздел добавлен в конец).

Если рецензент JNT потребует сокращений, §7.2 (таблица) можно сократить до двух простых (17 и 41) — этого достаточно для доказательства.
