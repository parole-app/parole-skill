# `cardTemplate` reference

Read this before writing a `cardTemplate`. It is the detailed reference for section 8 of [SKILL.md](SKILL.md): where the template goes, its shape, how values bind, every building block, the rich-text marks, the colour palette, the validation rules, and how import errors are reported.

## Where it goes

Put `cardTemplate` inside `handout`. Values that are not `zh` or `fr` go in each card's `fields` object:

```json
"handout": { "...": "...", "practiceMode": "sentence", "cardTemplate": { ... } },
"cards": [ { "zh": "...", "fr": "...", "group": "...", "languages": { ... }, "fields": { "gender": "阴性", "examples": ["...", "..."] } } ]
```

## Several templates in one handout

When different cards need different exercises, keep the default in `cardTemplate` and add more templates by name in `cardTemplates`. A card picks one with `template`; a card without `template` uses `cardTemplate`:

```json
"handout": { "...": "...", "practiceMode": "sentence", "cardTemplate": { ... }, "cardTemplates": { "order": { ... }, "choose": { ... } } },
"cards": [
  { "zh": "...", "fr": "...", "group": "...", "languages": { ... }, "fields": { "gender": "阴性" } },
  { "zh": "...", "fr": "...", "group": "...", "languages": { ... }, "template": "order", "fields": { "chunks": ["...", "..."] } }
]
```

- `cardTemplates` holds 1 to 8 templates. Each name is lowercase letters, digits, `_` and `-`, starts with a letter and is up to 40 characters.
- Every named template is a complete template, with the same shape and rules as `cardTemplate`.
- `cardTemplates` is only allowed next to a `cardTemplate`, and a card's `template` is only allowed when the handout has `cardTemplates`.
- A card's `template` must name an entry of `cardTemplates`. Its `fields` and required values follow that template, not the default.
- Import errors for a named template use paths like `/handout/cardTemplates/order/front/...`; a card that names a missing template is reported at `/cards/<index>/template`.

## The template

```json
{
  "format": "parole-card-template",
  "version": 1,
  "name": "Spell the word",
  "language": "fr",
  "fields": [ ... ],
  "front": { "root": "...", "elements": { ... } },
  "back": { "root": "...", "elements": { ... } }
}
```

- `name`: up to 60 characters. `language`: the targetLanguage code; read-aloud uses it.
- `fields`: 2 to 12 fields, each `{ "id", "label", "type", "required", "source"? }`.
  - `id`: lower_snake_case, starts with a letter, up to 40 characters, unique.
  - `label`: 1–60 characters, in sourceLanguage.
  - `type`: `"text"` or `"list"`. `required`: `true` or `false`.
  - Exactly one field has `"source": "zh"` and exactly one has `"source": "fr"`; both are required text fields. Their values come from the card's `zh` and `fr`. Every other field has no `source`, and its value goes in the card's `fields`.
- `front` and `back`: a tree of elements. `root` is the id of the top element. `elements` maps ids (lower_snake_case) to `{ "type", "props", "children" }`; `children` is a list of element ids, `[]` when empty.

## Binding values

A prop shows a card's value with `{ "$state": "/card/<fieldId>" }`. Text props may also be a fixed string of 1–200 characters, the same on every card. Props named `items`, `options`, `translations`, `rows`, `chunks` and `blanks` need a list field; all other bindings need a text field.

## Building blocks

| Type | Props | Notes |
|---|---|---|
| `Stack` | `gap`: sm, md, lg; `align`: start, center | Vertical group. Up to 12 children. |
| `Columns` | `gap`: sm, md, lg | Side by side. 2 or 3 children. |
| `Text` | `value` (required); `variant`: title, subtitle, body, caption, phonetic; `size`: sm, md, lg, xl; `tone`: default, accent, muted, success; `align`: start, center; `lookup`: true or false; `color`: a palette colour (overrides `tone`); `weight`: regular, medium, semibold, bold; `font`: sans, serif, phonetic; `italic`: true or false; `rich`: true or false | `phonetic` uses a font for IPA. With `lookup: true` the learner can tap a word to see its meaning; use it for text in `language`. With `rich: true`, `**bold**` and `[[text|colour]]` marks are parsed (see "Rich text"). `rich` and `lookup` cannot both be true. |
| `Callout` | `value` (required); `title` (1–60 characters); `tone`: info, tip, warning | A highlighted box, for example for a rule or an example. |
| `Badge` | `value` (required); `tone`: default, accent, success | A short label, such as gender or level. |
| `List` | `items` (required, list field); `title` | A bulleted list. |
| `Speak` | `value` (required, a binding); `label` (1–60 characters); `variant`: button, icon; `size`: sm, md, lg | A button that reads the value aloud in `language`, with Parole's read-aloud voice. `variant: icon` is a small round play button that sits inline after a word or sentence. |
| `Reveal` | `value` (required); `label` (1–60 characters); `tone`: info, tip | A button that shows the value when tapped, such as a hint on the front. Hidden until tapped. |
| `Divider` | none | A line. |
| `TextInput` | `answer` (required, the `fr` field); `placeholder` (1–60 characters) | The learner types the answer. |
| `Cloze` | `sentence` (required text field); `answer` (required, the `fr` field); `blanks` (a required list field) | Without `blanks`: one blank, the answer. It must appear in the sentence exactly, as whole words; its first occurrence becomes the blank. With `blanks`: each item is one blank, so a sentence can have several. `sentence` may then be the `fr` field itself. Every item must appear in the sentence exactly, as whole words, and items must not overlap; the learner fills them in sentence order, and an item listed twice blanks its next occurrence. |
| `Choice` | `options` (required list field); `answer` (required, the `fr` field) | 2 to 6 different options; one is exactly the answer. |
| `Order` | `chunks` (required list field); `hint` (1–60 characters) | Reorder shuffled chunks into the answer. `chunks` is in the correct order; joined with spaces it must equal the `fr` answer. The learner taps the shuffled words to build the sentence; graded. Front only, counts as the one answer block. |
| `Record` | `model` (a text field, optional); `maxSeconds`: `"10"`, `"20"`, `"30"` (strings, default `"20"`); `label` | Shadow reading: if `model` is set, a button plays it; the learner records locally in the browser (submission for feedback requires an explicit action where available) and can replay or redo. Not graded. Keep answer audio on the back unless it is intentionally a listening prompt. Recording needs browser microphone support and permission. |
| `Icon` | `name` (required, from the list below); `size`: sm, md, lg; `color`: a palette colour; `label` (1–60 characters) | A small site icon. Give a `label` for meaning, or leave it decorative. Allowed names: speaker, play, star, bookmark, check, close, info, sparkle, flame, clock, user, bubbles, mic, note, globe, document, image, arrowRight, lock, practice, search, shield. |
| `Inline` | `gap`: xs, sm, md; `align`: baseline, center; `justify`: start, center | A row that puts Text, Speak, Badge and Icon side by side and wraps on narrow screens. Children may only be `Text`, `Speak`, `Badge` or `Icon`. |
| `Box` | `background`: none, subtle, accent-soft, success-soft, warning-soft; `border`: none, all, left; `radius`: none, sm, md, lg; `padding`: none, sm, md, lg; `gap`: sm, md, lg; `align`: start, center | A framed block: a subtle or coloured panel, or a left bar for a quote. Children stack vertically. |
| `Examples` | `items` (required list field); `translations` (a list field, one per item by index); `highlight` (a text field, bolded inside each item); `speak`: true or false; `style`: quote, plain; `title` | Shows paired French + translation lines. `highlight` bolds that word in every sentence; `speak: true` adds a small play button per line; `style: quote` draws a left bar. |
| `Table` | `rows` (required list field); `header`: true or false; `rich`: true or false; `columns`: auto, equal; `striped`: true or false; `title`; `align`: start, center | A table for paradigms such as verb conjugations. Each list item is one row; cells split at a plain vertical bar. Escape a literal bar with a backslash (two backslashes in JSON). With `header` the first row is the column header; otherwise the first column is a row header. `rich` parses cell marks; `striped` shades alternate rows. Up to 30 rows, 6 columns, 200 characters per cell; scrolls sideways on narrow screens. |

All props are optional unless marked required. Any other prop or type makes the template invalid. There is no HTML, styling, link, image, script or event.

## Rich text

Set `"rich": true` on a `Text` to style parts of one line. Only two marks exist:

- `**text**` — bold.
- `[[text|colour]]` — colour the text with a palette colour; bold may nest inside it, like `[[**maison**|feminine]]`.
- `\*`, `\[`, `\]`, `\\` — show those characters literally.

Anything malformed (unpaired marks, a colour outside the palette, colour inside bold) is shown as plain text, never an error. Because `rich` rewrites the text into runs, it cannot be combined with `lookup` (tap-to-look-up needs plain text). Colours come from the palette below.

## Palette colours

`color` and the `[[text|colour]]` colour may be: `default`, `muted`, `accent`, `success`, `warning`, `danger`, `masculine` (blue), `masculine-soft`, `feminine` (red), `feminine-soft`. A component's `color` prop is fixed for the whole template. For mixed genders, put rich marks in a per-card display field and bind it to a `Text` with `rich: true`; keep `fr` plain. This allows different gender colours without splitting the handout. Headwords bold, secondary text `muted`. See [design.md](design.md) for complete layout and exercise recipes.

## Rules

- `Stack`, `Columns`, `Inline` and `Box` have children. Each element is used once and is reachable from `root`. At most 30 elements per side, nested at most 5 deep. `Inline` children may only be `Text`, `Speak`, `Badge` or `Icon`.
- The front has at most one answer block (`TextInput`, `Cloze`, `Choice` or `Order`), and the back has none. Without an answer block, the learner flips the card and rates themselves.
- The front must not show the `fr` field (only `Speak` may read it, for dictation). The back must show the `fr` field.
- Answers are compared after ignoring letter case, extra spaces and the style of apostrophes. Accents and punctuation must match, so keep the `fr` answer short for `TextInput`.
- Card values: text up to 2000 characters; lists up to 30 non-empty items of up to 300 characters. Every required field has a value on every card.

## Checking it

When the user imports the file, Parole checks the template with the same rules as its server and shows a preview of the first card. If something is wrong, it lists each problem as a JSON path and a reason, for example `/handout/cardTemplate/front/elements/meaning/props/value: shows the answer on the front`. When the user sends you such a list, fix exactly those places and return the whole file again.

See `examples/zh-fr-template.json`, `examples/zh-fr-template-word.json`, `examples/zh-fr-template-conjugation.json`, `examples/zh-fr-template-order.json` and `examples/en-fr-template-cloze.json` for complete handouts with a template, and `examples/zh-fr-template-mixed.json` for one with several templates.
