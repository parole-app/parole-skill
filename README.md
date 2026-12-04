# Parole handout Skill

用你自己的 AI 制作可导入 [Parole](https://parole-langue.xyz) 的讲义。
Make handouts for [Parole](https://parole-langue.xyz) with your own AI.

## 怎么用

1. 把这个仓库的地址发给你的 AI，请它阅读 `SKILL.md` 后按说明制作讲义：
   `https://github.com/parole-app/parole-skill`
   - Claude：可以下载本仓库，把整个文件夹作为 Skill 安装。
   - 打不开链接的 AI：在 Parole 的“新建讲义 → Skill”里点“复制 Skill”，把内容发给它。
2. 发送你的学习材料或主题，说明用什么语言学什么语言。
3. 把 AI 生成的 JSON 保存为 `.json` 文件，在 Parole 的“新建讲义 → Skill”里导入。

## How to use

1. Send this repository's address to your AI and ask it to read `SKILL.md` and follow it:
   `https://github.com/parole-app/parole-skill`
   - Claude: download this repository and install the folder as a Skill.
   - If your AI cannot open links: in Parole, go to **New handout → Skill**, click **Copy Skill** and send the text to it.
2. Send your study material or topic, and say which language you know and which one you are learning.
3. Save the JSON your AI returns as a `.json` file and import it in Parole under **New handout → Skill**.

## 文件 / Files

- `SKILL.md`: the instructions for the AI
- `examples/`: complete handouts that import into Parole
