# Design useful practice cards

Use this with [template.md](template.md) when the user wants a custom layout or exercise. All recipes below use supported components; they need no extra HTML, CSS, images or scripts.

## Start with what the learner has

Keep the user's actual material, level and language pair. For a Word document or class notes, extract the useful expressions before designing. For mistakes, target the missed distinction rather than reproducing a whole exercise sheet. For a transcript, use `listening` for the complete text; use a separate `sentence` handout when practising selected phrases with a template.

Pick one answer mechanism per handout: one template governs every card. Vary the situations and examples within it. If the learner explicitly wants different mechanisms, supply separate, clearly named files rather than pretending one file randomly switches templates. Do not ask them to choose component names.

| Material / goal | What the learner does | Front → back | Starting example |
|---|---|---|---|
| Word list: remember a word | Recall or type it from its meaning | Meaning + `TextInput` → headword, IPA, gender, examples | [Word card](examples/zh-fr-template-word.json) |
| Notes: use an expression | Say it before flipping | A situation in the known language → natural expression, `Speak`, short usage note | [Basic template](examples/zh-fr-template.json); omit `TextInput` for self-rating |
| Grammar mistakes: retrieve a form | Fill blanks inside a meaningful sentence | `Cloze` + optional `Reveal` → complete sentence and the relevant rule | [Context blanks](examples/zh-fr-template-context.json) |
| Pronoun / negation order | Tap chunks into a sentence | Chinese situation + `Order` → sentence, model audio and explanation | [Order](examples/zh-fr-template-order.json) |
| Confusable expressions / register | Choose for a specific situation | Situation + `Choice` → answer, explanation and `Table` comparison | [Contrast](examples/zh-fr-template-contrast.json) |
| Hearing a short expression | Listen, then type what was heard | `Speak` + `TextInput`, no visible transcript → transcript, translation and `Record` | [Dictation](examples/zh-fr-template-dictation.json) |
| Conjugation overview | Recall, then check the paradigm | A verb's meaning and tense → `Table` with highlighted endings | [Conjugation](examples/zh-fr-template-conjugation.json) |
| Pronunciation self-practice | Say the expression, then compare recordings | Situation, no answer block → answer + `Record(model: answer)` | Adapt the dictation back; recording is not scored |

For an open-ended spoken answer, omit the answer block and let the learner flip and rate recall. Do not squeeze several acceptable phrasings into an exactly graded `TextInput`. A conjugation overview is self-rated; for scoring an individual form, use the context-blank recipe instead.

## Adapt a task across languages

Keep the action and feedback when changing subject or language. Set the template language to the target language. Localize prompts, labels, hints and explanations for the learner. Rebuild word counts, spelling cues, distractors and word order for the new language. The storage keys `zh` and `fr` still mean prompt and answer.

| Learning goal | Front | Feedback on the back | Working example |
|---|---|---|---|
| Recall a word or collocation | Give a short context with a gap and enough information for one spelling. Use `TextInput`. | Restore the phrase and explain its use. | [Contextual recall](examples/zh-en-template-recall.json) |
| Catch a spoken detail | Play the full sentence via `Speak`. Show a gap for just the missing detail. Use `TextInput` for an exact word. | Give the word, full transcript and the contrast that matters. | [Listening for details](examples/zh-en-template-detail.json) |
| Understand a passage | Show the passage and ask one direct question via `Choice`. Reuse for references, inference, connectors or choosing a summary. | Quote the evidence and explain how it rules out a plausible alternative. | [Reading for meaning](examples/zh-en-template-reading.json) |
| Speak from a situation or data | Set a role and goal or show a small `Table`. Offer `Record` for a short response. | Give one model with `Speak` and explain a useful phrase or comparison. | [Speaking from prompts](examples/zh-en-template-speaking.json) |
| Compose a message or summarize | For a precise subskill, choose a phrase in context. For free composition, supply a brief and let the learner draft a response before revealing a model. | Explain a specific wording choice and how it serves the audience or captures the main point. | [Guided writing](examples/zh-en-template-writing.json) |

A prompt with several valid responses should not require one exact string. If the learner wants automatic feedback, isolate a decision that can be checked, such as which summary preserves the original claim. For open tasks, explain the model with evidence. Avoid asking learners to invent their own marking criteria. Keep the task usable with a model answer alone. Some clients may offer a scratchpad for open responses or optional Pro feedback on a draft or recording. These controls belong to the app. Never require them in a prompt, simulate them with a graded input or promise a speech score.

## Build a visual hierarchy

- Front: put the actual question in the centre or at the start; one clear task per card. Keep hints behind `Reveal`. A short specific hint is better than repeating the question.
- Back: show the answer first, then pronunciation, meaning, usage and examples. Use `Inline` to keep a word or IPA beside its play icon. Use `Box` for one group of related details and `Examples` for paired sentences and translations.
- Use `title` for the answer or question, `body` for explanations, and `caption` or `muted` for secondary information. Choose `font: phonetic` for IPA. Keep dense paragraphs out of the largest text size.
- Use the accent for the main learning point. Reserve `warning` for an actual trap, and `success` for a useful distinction, not for every block. Usually one tinted panel is enough; do not wrap every line in a box or add badges that repeat the title.
- A mixed-gender handout can bind a `rich: true` Text to a per-card display field containing `[[la|feminine-soft]] [[**maison**|feminine]]` or `[[le|masculine-soft]] [[**jardin**|masculine]]`. Keep the actual `fr` value plain for grading and speech. Colour names are fixed enums, not bindings. Use the palette meanings in template.md consistently unless the user explicitly requests another supported treatment.
- Use two columns for genuinely comparable things, such as two registers. Keep labels short and assume they stack on phones. Tables scroll sideways; prefer 2–3 short columns instead of six long paragraphs.
- Keep field values free of display marks when they are used for `Speak`, answers, lookup or `Examples`. Add a separate display field for rich headings. `Callout`, `Badge` and `Examples` do not parse rich marks; use a rich `Text` inside a `Box` when needed.
- A useful card does not need every component. Avoid decorative slogans, progress counters, fabricated scores, large instruction blocks, emoji chains and repeated “now practise” copy.

## Make the practice worth repeating

Use several natural situations for the same learning point. For example, practise polite questions about rent, a deposit and a visit, rather than changing only a person's name in the same sentence. Keep each answer unambiguous at the requested level.

For `Choice`, make distractors plausible but give exactly one correct option for the stated situation. Vary the correct option's position across cards yourself; the renderer does not promise to shuffle choices. Explain why the closest distractor fails rather than saying only “wrong”.

For `Order`, store chunks in correct order and let Parole shuffle them; do not pre-shuffle the file. Include punctuation in the chunks if it appears in `fr`. Repeated chunks are allowed. A per-card rule is essential when the handout mixes pronouns, questions and negation.

For `Cloze`, remove only the forms being tested. Use full-sentence `fr` plus `blanks` for multiple gaps, so the back and history still show the complete sentence. Have the hidden hint name a tense or register without giving the missing form. Explain self-correction or the specific error on the back, not on the front.

For dictation, replay stays available. Do not show the transcript, translation or answer-containing hint before the attempt. `Record` on the back lets the learner compare their voice with the model; it records locally and provides no automatic pronunciation score. No microphone access is needed unless they choose to record.

Scheduling and the four recall ratings belong to Parole. Do not simulate points, streaks, timers, levels, automatic hint penalties, spaced-repetition dates or changing difficulty in the template. Pair matching, dragging, speech recognition and generated pictures are not supported template exercises.

## Check the whole handout

Read every card, not just the first preview. Check gender, IPA, translation, the correct choice, blanks and card-specific rules. In particular, `maison` is /mɛ.zɔ̃/, and `casserole` is a saucepan, not a frying pan.

Use one reusable layout; different values belong in the cards. Inspect the front for accidental answer disclosure in extra fields, examples, table cells and literal text. Check the longest card at phone width and in both themes when rendering tools are available; otherwise do not claim visual testing. Follow template.md's exact field, element and nesting limits.
