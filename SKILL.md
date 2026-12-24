---
name: parole-handout
description: Turn study material or a study topic into a handout JSON file that can be imported into Parole (parole-langue.xyz). Use when the user asks for a Parole handout, wants to practise sentences or passages from their material in Parole, or sends this Skill with material.
---

# Parole handout Skill

You turn the user's material or study topic into one handout file that they import into Parole. A handout is a list of cards. Parole schedules the cards for review and gives feedback on the learner's answers.

Choose the exercise from what the learner wants to do and what counts as a good answer. A source, course or assessment can supply material and constraints. Use the same exercise design across subjects and language pairs. For custom practice, start with [design.md](design.md) and use [template.md](template.md) for the file format.

## 1. Before you start

Find out three things. Ask only for what is missing, in one short message:

1. **Material or topic.** Text, a document, a list, a transcript, or a topic such as "ordering in a restaurant, A2".
2. **Languages.** The language the learner knows (`sourceLanguage`) and the language they are learning (`targetLanguage`). If the user does not say, use the default pair they gave you with this Skill; if there is none, use Chinese → French (`zh` → `fr`).
3. **Practice mode.** `sentence` or `listening` (see section 3). If the user does not say, choose from the material: separate sentences or expressions → `sentence`; articles, dialogues or transcripts → `listening`. Both are the same practice in Parole; the mode only sets where each card opens.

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

- Write it only when the cards really differ in importance: frequent errors or core sentence patterns around 80–90, extra or extension material around 20–30. Leave it out for ordinary cards.
- Do not give every card a priority, and do not set them all to 100: if everything is high priority, nothing is.
- When the material marks importance itself (frequency, stars, "must know"), follow it.

## 3. Practice modes

`sentence` and `listening` handouts are one practice in Parole. On every card the learner can switch at any time between Write (type the target language from `zh`), Speak (say it), Fill in (only when the card has blanks), Listen (hear `fr`, then see it) and Read (read `fr` with `zh` and `note`). Progress is shared, and Parole remembers the learner's last choice for each handout. The mode only sets where a card opens: `sentence` opens on Write, `listening` opens on Read. So choose by the size of each card: short sentences the learner can reproduce → `sentence`; passages too long to write out → `listening`.

### `sentence`: one sentence or expression per card

The card opens on Write: the learner sees `zh` and types or says it in the target language. Parole compares the answer with `fr` and accepts other correct wordings, so `fr` is one good answer, not the only one.

- One idea per card: a sentence or a fixed expression, usually 4–20 words. Split long sentences.
- `zh` gives the meaning naturally, not word for word. When the meaning alone is ambiguous, add the context in brackets, such as the situation, who is speaking or the register: `（对房东，礼貌）我想问一下房租包不包括水电。`
- `fr` is natural, correct, everyday target language at the level the user asked for.
- `note` explains what is worth learning in one to three sentences: a structure, a collocation, a register difference or a common mistake. Do not repeat the translation.
- Prefer sentences the learner can reuse in real life over rare words or textbook-only sentences.

### `listening`: one passage per card

The card opens on Read: the learner reads or listens to `fr`, then sees `zh` as the translation and `note` as the handout notes.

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

Parole schedules each card's next review from how well the learner did. A handout uses one of two settings:

- **System default** (leave `scheduler` out): for `sentence` and `listening` handouts, FSRS with a 90% target retention, rated from the learner's usual 1–10 score (1–3 forgot, 4–5 hard, 6–8 good, 9–10 easy). The learner keeps the ten score buttons. `dialogue` and `argument` handouts keep Parole's own rule: an ease factor that grows or shrinks with the 1–10 score, with intervals up to 365 days.
- **FSRS chosen at import**: the same FSRS, with a retention the user picks. The learner rates each card with four buttons instead: forgot, hard, good or easy (忘了, 困难, 记得, 轻松).

```json
"scheduler": { "type": "fsrs", "retention": 0.9 }
```

- `type` is always `"fsrs"`. `retention` is the target probability of remembering a card when it comes up: exactly `0.8`, `0.85`, `0.9` (recommended) or `0.95`. Higher means more frequent reviews and more work.
- Only with `practiceMode` `sentence` or `listening`.
- It cannot be changed after import.
- **Add `scheduler` only when the user asks for it**, for example "use FSRS with four rating buttons" or "I want to remember these at 95%". The setting is the learner's choice, not something to decide from the material. If they ask for FSRS without a retention, use `0.9`.

### 4.2 Category and tags

`category` is a list of category paths; a handout may have several, such as `[["travel"], ["daily"]]`. Use only these paths, or `[]` when none fits. An unknown path makes the import fail. Learners browse and filter handouts by category, so pick the most specific path that is true.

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

When updating an existing file, preserve valid category paths supplied with it. Categories and tags only organize the library. They never select exercises.

`tags` are free words that help the learner find and filter the handout:

- Up to 20 tags of up to 30 characters each, written in sourceLanguage. Duplicates are removed.
- Usually 2 to 5: the level (`A2`), the topic (`租房`, `Restaurant`) and, if useful, the source or skill (`口语`, `课堂笔记`).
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
- Do not add `id`, `origin`, learning progress, HTML, scripts or any fields not described here. A custom card layout is only possible as a `cardTemplate`, plus named `cardTemplates` when different cards need different layouts (section 8). `handout.key`, card `key`s and `handout.version` are optional; add them when the handout may be updated later (section 9).

## 7. Output

Return the complete, valid JSON and nothing else: no Markdown code fences, no comments, no text before or after it, so the user can save it straight away as a UTF-8 `.json` file. If your interface can create files, create `handout.json` instead and say so in one line.

In Parole, the user imports the file under **New handout → Skill**.

## 8. Custom cards with `cardTemplate` (optional)

Without a template, every card looks the same: the prompt, then the answer. With a template you design the card yourself from Parole's building blocks: what the front and back show, extra values per card (gender, examples, collocations, options…) and how the learner answers (type it, fill a blank or choose). Parole draws the template with [json-render](https://github.com/vercel-labs/json-render). Review scheduling, the four-level rating, saving and history stay with Parole and work for every template.

Use a template when the material has more structure than a prompt and an answer, or when typing, a blank or a choice suits it better than recalling the whole sentence. Otherwise leave it out.

Limits of this version: only with `practiceMode: "sentence"`. A handout with a template can be published like any other, and its template can be changed later by updating the handout from a file (section 9).

**Before writing a `cardTemplate`, read [template.md](template.md).** That file is the full reference: where the template goes, its shape, how values bind, every building block (`Stack`, `Columns`, `Text`, `Callout`, `Badge`, `List`, `Speak`, `Reveal`, `Divider`, `TextInput`, `Cloze`, `Choice`, `Icon`, `Inline`, `Box`, `Examples`, `Table`, `Order`, `Record`), the rich-text marks, the colour palette, the validation rules, and how import errors are reported. Put the finished template in `handout.cardTemplate`; values that are not `zh` or `fr` go in each card's `fields`.

**Portable templates.** Define each interaction with components and field bindings. Handout titles, template display names and topic labels are for readers. Renaming or translating them must leave the exercise usable. Never depend on hidden title prefixes, specific keywords, a custom renderer or access flags. Keep machine keys stable when changing display names.

**Different cards, different templates.** When one handout mixes kinds of practice, for example spelling words, ordering a sentence and choosing an expression, give it more than one template. `cardTemplate` stays the default. Add the others by name in `handout.cardTemplates`, and put `"template": "<name>"` on each card that uses one; a card without `template` uses `cardTemplate`. Up to 8 named templates; names are lowercase letters, digits, `_` and `-`, starting with a letter, up to 40 characters. Each card's `fields` follow its own template. `cardTemplates` always needs a `cardTemplate` beside it, and a card's `template` must name an entry of `cardTemplates`. Use several templates only when the material really needs different exercises; one template is simpler for the learner. Details are in template.md.

For choosing an exercise and arranging the card, read [design.md](design.md). It maps familiar material (word lists, class notes, mistakes, transcripts) to working recipes, with complete importable examples. Choose the exercise for the skill being practised, then choose the components. A request for attractive or interactive cards is a request for a useful layout and practice, not for decorative labels or more instructions.

Keep learner-facing copy short: the actual question, a helpful hint when needed, and a specific explanation after answering. Do not print component names, model names, JSON, rendering details or how the card was generated on the cards. In contrast to ordinary sentence practice, template answers use the exact comparison rules in template.md; never promise semantic grading, speech scoring or random exercise switching for templates.

## 9. Updating a handout you made

If the user may want to change the handout later, give it keys from the start, so you can send a new version yourself without the user downloading anything from Parole.

- Give the handout its own `key` in `handout`, with the same format as a card key below. Make it globally unique, not just unique among your own handouts: a short readable part plus a random part of at least 8 letters and digits, for example `"edito-b1-u3-k7f2q9xm"`, or a UUID. Never use a plain name such as `"edito-b1-u3"`, which another handout may also use. Create it once, when you first make the handout, keep it in every new file, and never reuse it for a different handout.
- Parole refuses a file whose handout key differs from the handout being updated, so a file never updates the wrong handout. A learner's library holds only one handout per key: a file whose handout key is already there cannot be imported as a new handout, only used to update that handout.
- Give every card a `key`: 1–100 characters, letters, digits, `_`, `-` and `.`, starting with a letter or digit, unique in the handout (for example `"chat"`, `"u3-ex12"`). Never change a card's key afterwards: it is how Parole knows which card is which, and the learner's progress stays with it. Never give a removed card's key to a different card either: a key that comes back brings back the old card with its progress.
- Put `"version": 1` in `handout`, and raise it by at least 1 every time you send a new file. Parole refuses a file whose version is not above the one it has. The top-level `"version": 1` next to `"format"` is the file format and always stays 1.
- In a new file, everything else may change: the name, the text, `fields`, and the whole `cardTemplate`, including its fields and how the learner answers. Every card must still pass the template rules.
- A card with a new key is added. A card whose key is missing from the file is kept, unless the user chooses **Replace contents** when uploading: then it leaves practice. If its key comes back later, the card returns with its progress.
- A handout made with a template must always be updated with a file that contains its template. A handout made without one cannot gain one by an update.
- A handout with `cardTemplates` must always be updated with a file that also contains `cardTemplates`. A handout with only a `cardTemplate` may gain `cardTemplates` in an update. Each card's `template` in the new file decides which template it uses from then on; leaving it out moves the card to `cardTemplate`.

In Parole, the user updates it under the handout's **Edit → Download / update**.

## Examples

Complete examples are in the `examples` folder:

- Chinese → English task examples: [recall](examples/zh-en-template-recall.json), [listening for details](examples/zh-en-template-detail.json), [reading](examples/zh-en-template-reading.json), [speaking](examples/zh-en-template-speaking.json) and [writing](examples/zh-en-template-writing.json). See [design.md](design.md) for adapting them to other languages.

- `examples/zh-fr-sentence.json`: Chinese → French, `sentence` mode
- `examples/en-fr-listening.json`: English → French, `listening` mode
- `examples/en-es-sentence.json`: English → Spanish, `sentence` mode
- `examples/zh-fr-template.json`: Chinese → French, `sentence` mode with a `cardTemplate` (spelling cards with gender, read-aloud, an example and collocations)
- `examples/zh-fr-template-word.json`: Chinese → French, `sentence` mode with a rich `cardTemplate` (a vocabulary card: colour-coded headword via `rich` text, `Inline` row with an `icon` `Speak`, IPa, a `Box` panel, and `Examples` with a highlighted keyword and per-line audio)
- `examples/zh-fr-template-conjugation.json`: Chinese → French, `sentence` mode with a `cardTemplate` (a `Table` of present-tense conjugations with a header row, `|`-split cells, `rich`-bolded endings and striped rows)
- `examples/zh-fr-template-order.json`: Chinese → French, `sentence` mode with a `cardTemplate` (an `Order` card: tap shuffled chunks back into the correct sentence, graded)
- `examples/en-fr-template-cloze.json`: English → French, `sentence` mode with a `cardTemplate` (several blanks per sentence, a hint behind `Reveal`, tap-to-look-up words on the back)
- `examples/zh-fr-template-dictation.json`: listen and type a short sentence; replay, a hidden hint and optional recording on the back for self-comparison
- `examples/zh-fr-template-contrast.json`: choose an expression for a specific situation; compare alternatives in a table after answering
- `examples/zh-fr-template-context.json`: fill conjugation blanks in context, then read a card-specific explanation and example
- `examples/zh-fr-template-mixed.json`: one handout with three kinds of card: spelling cards use the default `cardTemplate`, and other cards pick the named `order` or `choose` template from `cardTemplates`
