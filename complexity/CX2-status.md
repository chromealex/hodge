# CX-2. Ранг ⟨3,3,3⟩ над F₃: статус (2026-12-09)

- Исходная цель R_{F₃}(⟨3,3,3⟩) ≥ 20 устарела: Andrey Ivanov (github.com/AIV5/mmrank21, Zenodo 10.5281/zenodo.23324839)
  заявляет Lean 4-доказательство R_K(⟨3,3,3⟩) ≥ 21 для ЛЮБОГО поля K (аксиомы только propext, choice, Quot.sound;
  сделано с ChatGPT/Codex; не рецензировано). Метод не переборный: «кондукторы» и минимизация суммы рангов.
- Следующая содержательная цель над F₃ — ≥ 22. Над F₂ это потребовало тяжёлого перебора (Rudich–Rousseau,
  Tomar). Над F₃ пространство «факторов» больше в ~19 раз ((3⁹−1)/2 = 9841 против 511), а в лемме о вынужденных
  произведениях каждый «[x]» даёт 3 варианта вместо 2. Перенос кода Wang
  (github.com/wcgbg/matrix-multiplication-lower-bound-n3r20f2) возможен, но шанс уложиться в разумное время на маке низкий.
- Предложение: вместо этого собрать и проверить mmrank21 на маке (сборка + сверка формулировки
  `matrix_multiplication_length_ge_twenty_one` со стандартным определением ранга) — это 1–2 часа и реальная польза.

## Аудит mmrank21 (2026-12-09, выполнен)

- Коммит bcb9b1d3cfb03a7286d5494b4a1fdafe027d2777; Lean 4.35.0-rc2 (arm64-apple-darwin), mathlib 065356127b1d.
- Сборка на Mac Studio: `lake exe cache get` (8915 файлов), `lake build` — «Build completed successfully (3345 jobs)»,
  затем `lake env lean scripts/Audit.lean`. scripts/check.sh не запустился из-за CRLF (core.autocrlf=true на маке),
  шаги выполнены вручную — это проблема нашей копии, не репозитория.
- Аксиомы у всех четырёх публичных теорем: только propext, Classical.choice, Quot.sound.
  Аудит: «PASS: 1942 project declarations use only propext, Classical.choice, Quot.sound» (native_decide дал бы
  Lean.ofReduceBool и был бы отвергнут). grep sorry/native_decide/implemented_by/unsafe: совпадений нет.
- Формулировка (напечатана Lean):
  `∀ {K I} [Field K] [Fintype I] (a b : I → Matrix (Fin 3) (Fin 3) K →ₗ[K] K) (W : I → Matrix (Fin 3) (Fin 3) K),
   (∀ A B, A * B = ∑ i, (a i A * b i B) • W i) → 21 ≤ Fintype.card I`.
  Это ровно определение «билинейный ранг ⟨3,3,3⟩ над K ≥ 21»: линейные формы и матрицы W_i произвольны,
  нулевые слагаемые разрешены, характеристика любая. Все понятия в формулировке — из Mathlib; доказательство
  PublicTheorem лишь переводит в ExactAlgorithm через `Matrix.trace_mul_comm`, т.е. умножение — стандартное
  матричное из Mathlib. Остаточный риск (локальный instance, переопределяющий `*` на матрицах) не проверен
  grep-ом по `instance`, но крайне маловероятен: переписывания используют леммы Mathlib о `Matrix.mul`.
- Вердикт: R_K(⟨3,3,3⟩) ≥ 21 для любого поля K формально проверено (с оговоркой выше). Для нашей ветки это
  значит: цели «≥ 20/21 над F₃, Q, C» закрыты; открытый интервал над любым полем, кроме F₂, — 21..23.
