# PTE Core handouts

Use these layouts for Chinese-guided English practice. Start with a linked example and replace its content and keys for a new handout. Keep stable keys when updating the same material. Follow [template.md](template.md) for component bindings and mixed templates.

## Choose the exercise

Set handout.practiceMode to `sentence`. The practice screen matches the **exact template name** below, including spaces and the middle dot. Customize the handout title separately. For mixed tasks, name each template and route each card to the right variant with its template key.

| Template name | What the learner does |
| --- | --- |
| PTE Core · 核心词汇 | [Type a word](examples/zh-en-pte-vocabulary.json) from an unambiguous meaning and hint, or choose between plausible alternatives. |
| PTE Core · 固定搭配与语境 | Complete a phrase in context. Explain the collocation in the answer. |
| PTE Core · 阅读逻辑 | Choose a connector or missing expression. Point to evidence in the passage. |
| PTE Core · 听力拼写 | Listen to the target with Speak and type its spelling. Hide the written target until review. |
| PTE Core · 精听反应 | [Listen for a detail](examples/zh-en-pte-listening.json). Bind Speak to recording, the complete English sentence. Leave a gap in the cue and accept the missing span as the answer. |
| PTE Core · 发音与跟读 | Play a model with Speak and use Record for repetition. Give a concrete stress or sound cue. |
| PTE Core · 情景口语 | Give a role, audience and goal before recording a response. Provide one possible response on the back. |
| PTE Core · 看图说话 | Supply a readable Table and a recording task. Check every comparison against the data. |
| PTE Core · 邮件写作 | [Draft an email](examples/zh-en-pte-email.json). Put 整封写作 or 分段练笔 in fields.topic for whole emails or paragraphs. Leave the front free of graded inputs so the editor opens. |
| PTE Core · 摘要训练 | Supply a source passage and a reference summary. Use Record for spoken responses. |

## Check before delivery

- Bind cue to zh and answer to fr. These are storage keys. Set each card's languages to sourceLanguage zh and targetLanguage en. Keep English answers in fr.
- Populate fields.topic, fields.instruction and fields.tip. Give one clear action before reveal and a useful explanation afterwards. Supply every extra field the selected template reads.
- Keep Speak content clean for narration. Exclude translations, gaps and stage directions. Let Parole handle playback.
- Grade only tasks with a definite answer. For open tasks, give a reference response and concrete examples of how it meets the prompt. Avoid asking learners to score themselves.
- AI feedback on supported drafts and recordings is a Pro action initiated by the learner. Leave entitlement checks to Parole. Never embed access flags, credentials or a promised exam score in the file.
- Test one card per variant, including reveal and retry where applicable. When publishing, use the standard public library, favorite and optional daily practice flow.
