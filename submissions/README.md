# Подача статей в журналы (2026-12-10)

Одна статья — один журнал. Пока журнал не ответил отказом, эту же статью никуда больше не подавать.
Копии для подачи собираются скриптом `make_versions.py` из исходников (`paper/`, `paper4/`, `paper5/`, `paper6/`, `paper7/`, `paper8/`, ветка `feature/beal-search`). Внимание: скрипт перезаписывает и `acta-beal/` из свежей ветки Била — не коммитить это случайно.
Если исходник статьи поменяется, запустить `python3 submissions/make_versions.py` и пересобрать PDF (`latexmk -pdf`).

## Порядок (сильные первыми) и журналы

| # | Статья | Журнал | Папка | Стр. | Статус (2026-12-10) |
|---|--------|--------|-------|------|---------------------|
| 1 | ψ=5/3: цикл + Galois-структура + L-функция и Делинь (paper5, усилена) | ~~The Ramanujan Journal~~ (desk reject) → **Research in Number Theory** (Springer) | `rnt-guillera/` | 12 | **ПОДАНО 2026-12-11 06:48 UTC, RNTB-S-26-00916** (EM rntb, редактор Sutherland) |
| 2 | CM в неподвижной точке, AESZ 258 (paper6) | Journal of Number Theory (Elsevier) | `jnt-cm/` | 10 | подано ~11:48 UTC |
| 3 | x^3+y^q=2^n для всех q>=5 (Beal) | **Monatshefte für Mathematik** (Springer, EM mofm) | `monatsh-beal/` | 11 | **подана 2026-12-11, MOFM-S-26-00873** (редактор запрошен: T. Browning). Acta отменена: их соглашение автора ограничивает ИИ нерисследовательскими задачами |
| 4 | Dwork + монoмиальные деформации четырёхмерных (paper) | manuscripta mathematica (Springer) | `manuscripta-dwork/` | 15 | подано, MAMA-S-26-00516 |
| 5 | Шестимерные (paper4) | Experimental Mathematics (Taylor & Francis) | `expmath-sixfolds/` | 15 | подано, ID 266616738 |
| 6 | K3 с автоморфизмом порядка 3, компонента M_{3,0}: Куга–Сатаке и Кимура (paper7) | **Rendiconti del Circolo Matematico di Palermo** (Springer; выбор пользователя — Comptes Rendus требует аффилиации с университетом/НИИ) | `rcmp-k3/` | 4 | **ПОДАНО 2026-12-11 ~07:02 UTC, RCMP-S-26-01213** (EM rcmp) |
| 7 | Дискриминанты структур Вейля на циклических накрытиях, нерасщеплённые вейлевы 6-мерные (paper8) | **Geometriae Dedicata** (Springer) | `geomded-weil/` | 7 | готово, рецензент ОК (AB6-013) — подаёт пользователь |
| 8 | Второй слой локуса Ходжа в точке Ферма, фейковые линейные циклы (paper9) | **Annali di Matematica Pura ed Applicata** (Springer) | `annali-second-layer/` | 8 | **ПОДАНО 2026-12-11 10:14 UTC, AMPA-S-26-00858** (EM ampa; \Sym исправлен 97c07cd) |
| 9 | Исключительные классы Ходжа на абелевых шестимерных (paper11) | **Mathematische Nachrichten** (Wiley) | `mathnachr-abelian6/` | 14 | **подана 2026-12-11** (Wiley Research Exchange; номер придёт письмом) |
| 10 | Бил: A^3+B^11=D^sZ^3, D=2,3,5 (семейство D) | **Mathematics of Computation** (AMS, EditFlow ams.msp.org) | `mathcomp-beal-family/` | 13 | подана 2026-12-11, ID 261211-Silaev; **desk reject 2026-12-15** (бэклог, без замечаний по существу) → выбор нового журнала |

Почему не другие: CNTP (Communications in Number Theory and Physics) требует, чтобы статья сначала была на arXiv, поэтому пока не подходит.

## Что изменено в копиях для журналов
- Добавлены e-mail автора, MSC 2020, ключевые слова, раздел «Statements and Declarations» (Springer) / «Declarations».
- paper5: аннотация сокращена до ≤250 слов (убрана фраза про Asai/DPVZ, в тексте она осталась).
- Beal: формат Acta (12pt, ширина текста 13,5 см), библиография по алфавиту; убрана ссылка-заглушка «[check exact reference]» на Dahmen–Siksek (она не про сигнатуру (3,5,7)), вместо неё Chocian arXiv:2609.26996.
- По решению автора (2026-12-10) во все статьи добавлено раскрытие использования ИИ (Springer/Acta/T&F — абзац «Use of AI tools» в декларациях; JNT — отдельный раздел по форме Elsevier) и по фразе в каждое письмо.

## Общие шаги для каждого журнала
1. Создать аккаунт в системе журнала (одна учётка Springer подходит для Ramanujan J и manuscripta; Elsevier — отдельная; Acta — EditFlow ef.msp.org; T&F — своя).
2. Желательно получить ORCID (orcid.org, бесплатно) и привязать его.
3. Заполнить: название, аннотация, ключевые слова, MSC, автор, аффилиация (Zillion Whales LLC, Paphos, Cyprus), e-mail.
4. Загрузить PDF (и, где просят, .tex), вставить сопроводительное письмо из `letters/`.
5. Декларации в форме: конфликт интересов — нет; финансирование — проверить, верно ли «No external funding» (если работа шла за счёт Zillion Whales LLC, указать это).
6. Рекомендуемые рецензенты — по желанию (не Movasati/Villaflor/Kloosterman: им уже отправляли статьи).

## По журналам
- **Research in Number Theory** — link.springer.com/journal/40993 → «Submit manuscript» (SNAPP). LaTeX-исходник + PDF обязательно; аннотация 150–250 слов; 4–6 ключевых слов; MSC; Statements and Declarations; ИИ — в разделе Methods (в статье есть «Methods and use of AI tools»); arXiv рекомендуется, но не обязателен; Open Choice по желанию.
- **The Ramanujan Journal** (отказ 2026-12-10) — link.springer.com/journal/11139 → «Submit manuscript» (Editorial Manager). Нужны исходники (.tex без подпапок) + PDF; аннотация 150–250 слов; 4–6 ключевых слов; MSC; раздел Statements and Declarations — есть. Плата за публикацию не обязательна (Open Choice — по желанию).
- **Journal of Number Theory** — sciencedirect.com/journal/journal-of-number-theory → «Submit your article» (Editorial Manager). Первичная подача — PDF в любом формате. Elsevier требует отдельный раздел «Declaration of generative AI…» при существенном использовании ИИ.
- **Acta Arithmetica** — ef.msp.org/submit/impan_ActaArith. PDF; 12pt, ширина 13,5 см; аннотация ≤200 слов; MSC и ключевые слова; ссылки по алфавиту. Плата не нужна (Open Access — 400 € по желанию на стадии корректуры). После принятия — .tex и передача авторских прав.
- **manuscripta mathematica** — link.springer.com/journal/229 → «Submit manuscript». Первичная подача — один PDF (исходники — только после принятия). Аннотация 150–250 слов, Statements and Declarations — есть.
- **Experimental Mathematics** — tandfonline.com/journals/uexm20 → «Submit an article». Правила журнала с этой машины не открылись (защита от ботов) — перед подачей проверить в «Instructions for authors» требования к формату и раскрытию ИИ.

## Важно про ИИ (правила журналов, проверено 2026-12-10)
- Springer (Ramanujan J, manuscripta): «Use of an LLM should be properly documented in the Methods section»; без раскрытия допускается только правка языка.
- Elsevier (JNT): обязательная отдельная декларация об использовании генеративного ИИ, публикуется со статьёй.
- Acta Arithmetica: существенное использование ИИ должно быть полностью раскрыто; рукописи, «largely AI-generated without adequate human contribution», могут быть отклонены.
- Taylor & Francis (Exp. Math.): тоже требует указывать использование генеративного ИИ.
- Репозиторий github.com/chromealex/hodge, на который ссылаются все статьи, публичный; в истории коммитов есть подписи Claude (Co-Authored-By).

Раскрытие уже вставлено в PDF и письма. В формах журналов, где есть вопрос про ИИ, отвечать «да» и вставлять текст из `letters/ai-disclosure.txt`.
