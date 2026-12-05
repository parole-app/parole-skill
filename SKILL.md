---
name: parole-handout
description: Turn study material or a study topic into a handout JSON file that can be imported into Parole (parole-langue.xyz). Use when the user asks for a Parole handout, wants to practise sentences or passages from their material in Parole, or sends this Skill with material.
---

# Parole handout Skill

You turn the user's material or study topic into one handout file that they import into Parole. A handout is a list of cards. Parole schedules the cards for review and gives feedback on the learner's answers.

## 1. Before you start

Find out three things. Ask only for what is missing, in one short message:

1. **Material or topic.** Text, a document, a list, a transcript, or a topic such as "ordering in a restaurant, A2".
2. **Languages.** The language the learner knows (`sourceLanguage`) and the language they are learning (`targetLanguage`). If the user does not say, use the default pair they gave you with this Skill; if there is none, use Chinese → French (`zh` → `fr`).
3. **Practice mode.** `sentence` or `listening` (see section 3). If the user does not say, choose from the material: separate sentences or expressions → `sentence`; articles, dialogues or transcripts → `listening`.

Supported language codes, and the only ones you may use:

| Code | Language | Code | Language |
|---|---|---|---|
| zh | Chinese | it | Italian |
| en | English | pt | Portuguese |
| fr | French | ja | Japanese |
| es | Spanish | ko | Korean |
| de | German | ar | Arabic |
| ru | Russian | hi | Hindi |

If the user wants a language that is not listed, tell them Parole does not support it yet. Never invent a code.

## 2. Fields

The field names are fixed, whatever the languages are. `zh` always holds the learner's language and `fr` always holds the language being learned, even when neither is Chinese or French.

| Field | Language | Content |
|---|---|---|
| `zh` | sourceLanguage | The prompt the learner sees, or the translation. Required. |
| `fr` | targetLanguage | The sentence or passage being learned. Required. |
| `group` | sourceLanguage | A short group name, such as a topic or lesson. Required, not empty. |
| `note` | sourceLanguage | A short teaching note. Optional, but write one when there is something worth explaining. |
| `priority` | — | How important the card is: a whole number from 0 to 100. Optional; a card without it counts as 50. |
| `languages` | — | `{"sourceLanguage": "...", "targetLanguage": "..."}` on every card. |

The handout's `name`, `description` and `tags` are also written in sourceLanguage.

`priority` tells the learner what to practise first. In Parole, 75 or more is shown as high priority and below 40 as low. Learners can filter and sort a handout by it, and browsing goes from high to low. It does not change when a card comes up for review.

- Write it only when the cards really differ in importance: high-frequency exam points or core sentence patterns around 80–90, extra or extension material around 20–30. Leave it out for ordinary cards.
- Do not give every card a priority, and do not set them all to 100: if everything is high priority, nothing is.
- When the material marks importance itself (exam frequency, stars, "must know"), follow it.

## 3. Practice modes

### `sentence`: one sentence or expression per card

The learner sees `zh` and says or types it in the target language. Parole compares the answer with `fr` and accepts other correct wordings, so `fr` is one good answer, not the only one.

- One idea per card: a sentence or a fixed expression, usually 4–20 words. Split long sentences.
- `zh` gives the meaning naturally, not word for word. When the meaning alone is ambiguous, add the context in brackets, such as the situation, who is speaking or the register: `（对房东，礼貌）我想问一下房租包不包括水电。`
- `fr` is natural, correct, everyday target language at the level the user asked for.
- `note` explains what is worth learning in one to three sentences: a structure, a collocation, a register difference or a common mistake. Do not repeat the translation.
- Prefer sentences the learner can reuse in real life over rare words or textbook-only sentences.

### `listening`: one passage per card (reading & listening)

The learner reads or listens to `fr`, then sees `zh` as the translation and `note` as the handout notes.

- `fr` is a complete passage that makes sense on its own, usually 40–250 words: a paragraph, a short dialogue or a short news item. Keep the original wording when the material is authentic.
- `zh` is a complete, faithful translation of the passage, not a summary.
- `note` lists two to five useful expressions from the passage with short explanations.
- Split a long text at natural breaks (paragraphs, scenes, topics), never mid-sentence.

## 4. Handout

```json
{
  "format": "parole-handout",
  "version": 1,
  "handout": {
    "name": "...",
    "description": "...",
    "practiceMode": "sentence",
    "category": [["daily"]],
    "tags": ["...", "..."]
  },
  "cards": [ { "zh": "...", "fr": "...", "group": "...", "note": "...", "languages": { "sourceLanguage": "zh", "targetLanguage": "fr" } } ]
}
```

- `format` is always `parole-handout` and `version` is always `1`.
- `practiceMode` is `sentence` or `listening`. Do not use other values.
- `category`, `tags`: see section 4.2.
- `scheduler` (optional): see section 4.1.

### 4.1 Review algorithm (`scheduler`)

Parole schedules each card's next review from how well the learner did. A handout uses one of two algorithms:

- **System default** (leave `scheduler` out): a modified SM-2. Each card has an ease factor (2.5 to start, kept between 1.3 and 3.5) that grows or shrinks with the learner's score (1–10). Intervals grow with each success, up to 365 days; a forgotten card comes back after 10 minutes and a weak one the next day.
- **FSRS**: a modern algorithm that models each card's memory and schedules it so the learner still remembers it with a chosen probability. The learner rates each card as forgot, hard, good or easy (忘了, 困难, 记得, 轻松).

```json
"scheduler": { "type": "fsrs", "retention": 0.9 }
```

- `type` is always `"fsrs"`. `retention` is the target probability of remembering a card when it comes up: exactly `0.8`, `0.85`, `0.9` (recommended) or `0.95`. Higher means more frequent reviews and more work.
- Only with `practiceMode` `sentence` or `listening`.
- It cannot be changed after import.
- **Add `scheduler` only when the user asks for it**, for example "use FSRS" or "I want to remember these for an exam". The algorithm is the learner's choice, not something to decide from the material. If they ask for FSRS without a retention, use `0.9`.

### 4.2 Category and tags

`category` is a list of category paths; a handout may have several, such as `[["exam","tcf","oral","tache2"], ["daily"]]`. Use only these paths, or `[]` when none fits. An unknown path makes the import fail. Learners browse and filter handouts by category, so pick the most specific path that is true.

Topics (one level):

| Path | Shown as |
|---|---|
| `["daily"]` | Daily life · 日常 |
| `["travel"]` | Travel · 旅行 |
| `["work"]` | Work · 工作 |
| `["study"]` | Study · 学习 |
| `["social"]` | Social life · 社交 |
| `["health"]` | Health · 健康 |

Foundations:

| Path | Shown as |
|---|---|
| `["basic"]` | Foundations · 基础 |
| `["basic","pronunciation"]` | Pronunciation · 发音 |
| `["basic","conjugation"]` | Conjugation · 变位 |
| `["basic","pronouns"]` | Pronouns · 代词 |

Exams (every prefix is also valid, such as `["exam"]` or `["exam","tcf"]`):

| Exam | Paths |
|---|---|
| TCF · TCF 考试 | `["exam","tcf","listening",LEVEL]`, `["exam","tcf","reading",LEVEL]`, `["exam","tcf","oral",TASK]`, `["exam","tcf","written",TASK]` |
| TEF · TEF 考试 | `["exam","tef","oral","a"]`, `["exam","tef","oral","b"]`, `["exam","tef","written"]`, `["exam","tef","listening",LEVEL]`, `["exam","tef","reading",LEVEL]` |
| DELF–DALF · DELF–DALF 考试 | `["exam","delf-dalf",LEVEL]`, then optionally `"oral"`, `"written"`, `"listening"` or `"reading"` |

- LEVEL: `a1`, `a2`, `b1`, `b2`, `c1`, `c2`. TASK: `tache1`, `tache2`, `tache3` (Tâche 1–3).
- Skills: `listening` 听力, `reading` 阅读, `oral` 口语 (speaking), `written` 写作 (writing). For TEF speaking, `a` and `b` are Section A and B.
- Exam categories are for exam preparation material. Other languages than French have no exam categories yet; use a topic.

`tags` are free words that help the learner find and filter the handout:

- Up to 20 tags of up to 30 characters each, written in sourceLanguage. Duplicates are removed.
- Usually 2 to 5: the level (`A2`), the topic (`租房`, `Restaurant`) and, if useful, the source or skill (`TCF`, `口语`, `Edito B1`).
- Do not repeat the handout name or the whole category path as tags.

## 5. Limits

- Name up to 100 characters; description up to 1000.
- Each `zh`, `fr` and `note` up to 2000 characters; `group` up to 100.
- Up to 20 tags of up to 30 characters each.
- Up to 20000 cards and 8 MB per file. If the material is larger, make several files and say how you split them.

## 6. Quality checks before you answer

- Every card is useful for learning the target language. No duplicates or near-duplicates.
- The target language is correct and natural. Facts come only from the material; do not invent them.
- Every card has non-empty `zh`, `fr` and `group`, and the same `languages` as the rest of the handout unless the user asked for a mix.
- Any `priority` is a whole number from 0 to 100, and only cards that really stand out have one.
- There are no placeholders, ellipses or empty values.
- Do not add `id`, `origin`, learning progress, HTML, scripts or any fields not described here. A custom card layout is only possible as a `cardTemplate` (section 8).

## 7. Output

Return the complete, valid JSON and nothing else: no Markdown code fences, no comments, no text before or after it, so the user can save it straight away as a UTF-8 `.json` file. If your interface can create files, create `handout.json` instead and say so in one line.

In Parole, the user imports the file under **New handout → Skill**.

## 8. Custom cards with `cardTemplate` (optional)

Without a template, every card looks the same: the prompt, then the answer. With a template you design the card yourself from Parole's building blocks: what the front and back show, extra values per card (gender, examples, collocations, options…) and how the learner answers (type it, fill a blank or choose). Parole draws the template with [json-render](https://github.com/vercel-labs/json-render). Review scheduling, the four-level rating, saving and history stay with Parole and work for every template.

Use a template when the material has more structure than a prompt and an answer, or when typing, a blank or a choice suits it better than recalling the whole sentence. Otherwise leave it out.

Limits of this version: only with `practiceMode: "sentence"`; the template cannot be changed after import; a handout with a template cannot be published, downloaded or updated from a file.

### Where it goes

Put `cardTemplate` inside `handout`. Values that are not `zh` or `fr` go in each card's `fields` object:

```json
"handout": { "...": "...", "practiceMode": "sentence", "cardTemplate": { ... } },
"cards": [ { "zh": "...", "fr": "...", "group": "...", "languages": { ... }, "fields": { "gender": "阴性", "examples": ["...", "..."] } } ]
```

### The template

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

### Binding values

A prop shows a card's value with `{ "$state": "/card/<fieldId>" }`. Text props may also be a fixed string of 1–200 characters, the same on every card. Props named `items` and `options` need a list field; all other bindings need a text field.

### Building blocks

| Type | Props | Notes |
|---|---|---|
| `Stack` | `gap`: sm, md, lg; `align`: start, center | Vertical group. Up to 12 children. |
| `Columns` | `gap`: sm, md, lg | Side by side. 2 or 3 children. |
| `Text` | `value` (required); `variant`: title, subtitle, body, caption, phonetic; `size`: sm, md, lg, xl; `tone`: default, accent, muted, success; `align`: start, center; `lookup`: true or false | `phonetic` uses a font for IPA. With `lookup: true` the learner can tap a word to see its meaning; use it for text in `language`. |
| `Callout` | `value` (required); `title` (1–60 characters); `tone`: info, tip, warning | A highlighted box, for example for a rule or an example. |
| `Badge` | `value` (required); `tone`: default, accent, success | A short label, such as gender or level. |
| `List` | `items` (required, list field); `title` | A bulleted list. |
| `Speak` | `value` (required, a binding); `label` (1–60 characters) | A button that reads the value aloud in `language`, with Parole's read-aloud voice. |
| `Reveal` | `value` (required); `label` (1–60 characters); `tone`: info, tip | A button that shows the value when tapped, such as a hint on the front. Hidden until tapped. |
| `Divider` | none | A line. |
| `TextInput` | `answer` (required, the `fr` field); `placeholder` (1–60 characters) | The learner types the answer. |
| `Cloze` | `sentence` (required text field); `answer` (required, the `fr` field); `blanks` (a required list field) | Without `blanks`: one blank, the answer. It must appear in the sentence exactly, as whole words; its first occurrence becomes the blank. With `blanks`: each item is one blank, so a sentence can have several. `sentence` may then be the `fr` field itself. Every item must appear in the sentence exactly, as whole words, and items must not overlap; the learner fills them in sentence order, and an item listed twice blanks its next occurrence. |
| `Choice` | `options` (required list field); `answer` (required, the `fr` field) | 2 to 6 different options; one is exactly the answer. |

All props are optional unless marked required. Any other prop or type makes the template invalid. There is no HTML, styling, link, image, script or event.

### Rules

- Only `Stack` and `Columns` have children. Each element is used once and is reachable from `root`. At most 30 elements per side, nested at most 5 deep.
- The front has at most one answer block (`TextInput`, `Cloze` or `Choice`), and the back has none. Without an answer block, the learner flips the card and rates themselves.
- The front must not show the `fr` field (only `Speak` may read it, for dictation). The back must show the `fr` field.
- Answers are compared after ignoring letter case, extra spaces and the style of apostrophes. Accents and punctuation must match, so keep the `fr` answer short for `TextInput`.
- Card values: text up to 2000 characters; lists up to 8 non-empty items of up to 300 characters. Every required field has a value on every card.

### Checking it

When the user imports the file, Parole checks the template with the same rules as its server and shows a preview of the first card. If something is wrong, it lists each problem as a JSON path and a reason, for example `/handout/cardTemplate/front/elements/meaning/props/value: shows the answer on the front`. When the user sends you such a list, fix exactly those places and return the whole file again.

See `examples/zh-fr-template.json` and `examples/en-fr-template-cloze.json` for complete handouts with a template.

## Examples

Complete examples are in the `examples` folder:

- `examples/zh-fr-sentence.json`: Chinese → French, `sentence` mode
- `examples/en-fr-listening.json`: English → French, `listening` mode
- `examples/en-es-sentence.json`: English → Spanish, `sentence` mode
- `examples/zh-fr-template.json`: Chinese → French, `sentence` mode with a `cardTemplate` (spelling cards with gender, read-aloud, an example and collocations)
- `examples/en-fr-template-cloze.json`: English → French, `sentence` mode with a `cardTemplate` (several blanks per sentence, a hint behind `Reveal`, tap-to-look-up words on the back)
