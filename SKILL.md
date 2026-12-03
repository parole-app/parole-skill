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
| `languages` | — | `{"sourceLanguage": "...", "targetLanguage": "..."}` on every card. |

The handout's `name`, `description` and `tags` are also written in sourceLanguage.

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
- `category` is a list of paths. Use only the paths below, or `[]` when none fits. A wrong path makes the import fail.
- `tags`: up to 20 short tags, such as the level and the topic.

Category paths:

- Everyday topics: `["daily"]`, `["travel"]`, `["work"]`, `["study"]`, `["social"]`, `["health"]`
- Foundations: `["basic"]`, `["basic","pronunciation"]`, `["basic","conjugation"]`, `["basic","pronouns"]`
- TCF: `["exam","tcf", SKILL, LEVEL_OR_TASK]`, where SKILL is `listening` or `reading` followed by `a1`–`c2`, or `oral` or `written` followed by `tache1`, `tache2` or `tache3`. The last part may be left out, such as `["exam","tcf","oral"]`.
- TEF: `["exam","tef","oral"]` with optional `"a"` or `"b"`; `["exam","tef","written"]`; `["exam","tef","listening"]` or `["exam","tef","reading"]` with optional `a1`–`c2`.
- DELF/DALF: `["exam","delf-dalf", LEVEL]` with LEVEL `a1`–`c2`, optionally followed by `oral`, `written`, `listening` or `reading`.

## 5. Limits

- Name up to 100 characters; description up to 1000.
- Each `zh`, `fr` and `note` up to 2000 characters; `group` up to 100.
- Up to 20 tags of up to 30 characters each.
- Up to 20000 cards and 8 MB per file. If the material is larger, make several files and say how you split them.

## 6. Quality checks before you answer

- Every card is useful for learning the target language. No duplicates or near-duplicates.
- The target language is correct and natural. Facts come only from the material; do not invent them.
- Every card has non-empty `zh`, `fr` and `group`, and the same `languages` as the rest of the handout unless the user asked for a mix.
- There are no placeholders, ellipses or empty values.
- Do not add `id`, `origin`, learning progress, HTML, scripts, card layouts or any fields not described here.

## 7. Output

Return the complete, valid JSON and nothing else: no Markdown code fences, no comments, no text before or after it, so the user can save it straight away as a UTF-8 `.json` file. If your interface can create files, create `handout.json` instead and say so in one line.

In Parole, the user imports the file under **New handout → Skill**.

## Examples

Complete examples are in the `examples` folder:

- `examples/zh-fr-sentence.json`: Chinese → French, `sentence` mode
- `examples/en-fr-listening.json`: English → French, `listening` mode
- `examples/en-es-sentence.json`: English → Spanish, `sentence` mode
