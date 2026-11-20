# 战略管理复习资料——共同规范（所有子任务必读）

你在为《战略管理》期末考试制作中文 LaTeX 复习资料。已安装 skill：`C:\Users\Administrator\.gemini\config\skills\latex-review-materials`。先读其 `SKILL.md` 的 §2.1/§3.5/§3.6 与 `references/latex-format-rules.md`，需要时看 `references/course-types.md` 商科部分、`references/templates/figures.tex`。

## 考试情报（来自老师录音 `f:\学习资料网站\战略管理2\markdown\战略管理考试范围与重点.md`，先读）
- 考试 2026-12-05；闭卷。题型：单选10道×2分=20；简答3道×10分=30；论述1道×20分=20；案例分析1道(3个小问)=30；合计100分，建议120分钟。无多选/判断/填空。
- 命题依据：教材为准；PPT有而教材无的不考。第4章(战略问题确认与基本战略选择)与第9章(战略实施)不在范围。
- 重点：业务战略(三种基本竞争战略：成本领先=教材称“低成本定位”，差异化，聚焦(成本聚焦/差异化聚焦))；公司层战略(多元化、纵向一体化、国际化、并购/联盟等)也考但深度较低，“越靠前讲的公司战略要求越高”。简答答要点即可，论述要充分。术语差异在试卷中括号并列，如“低成本定位战略（成本领先战略）”。
- 案例题须自包含(500-900字案例写进试卷，不能“见教材/见PDF”)；案例框与问题不分页(案例前 `\newpage`)；每小问后留 `\vspace{3.2cm}`。

## 材料位置
`f:\学习资料网站\战略管理2\markdown\` 下 .md 文本（用 read_file 读取）：chapter1导论(6)、chapter2外部环境分析(1)、chapter2外部环境分析1(1)、chapter3内部环境分析(1)、chapter5业务战略(1)、chapter5多元化战略(1)、chapter6多元化战略(2)、chapter6纵向一体化战略(1)、chapter7 国际化战略(1)、第8章 战略的推进方式 (1)（并购/联盟等）；案例：DEEPSEEK入局空调(1)、乐视的前世今生(1)、吉利并购沃尔沃的十年发展(1)、格兰仕二次创业(1)、案例讨论：携程入侵传统旅游业(1)；另有 纪要_战略管理考试范围与重点.md。
文件名中章号有重复（两个“chapter5”“chapter6”），读内容后自行梳理为教材章节结构并统一称呼。

## 输出规范
- 输出目录：`f:\学习资料网站\战略管理2\复习资料\_tex源文件\`。该目录已有 `preamble.tex`（含 `\documentclass` 与全部宏/彩框，勿修改）。你的 .tex 第一行写 `\input{preamble}`，随后可 `\fancyhead[R]{...}`(仅英文)、`\begin{document}…\end{document}`。不要再写 documentclass/usepackage（额外宏可在 begin{document} 前 `\newcommand`）。
- 盒子标题用短中文或英文，标题内不要有 `[` `]` 和英文逗号；盒子内表格用 center+tabular，不用 table 浮动；页眉仅英文；不用 emoji；不要网格/方格纸。
- 内容忠实于教材材料，具体完整，勿空泛；不确定处标注“以教材为准”。
- 写完后运行 `python C:\Users\Administrator\.gemini\config\skills\latex-review-materials\references\quality_check.py 你的文件.tex` 修到通过；然后在 `_tex源文件` 目录用 `xelatex -interaction=nonstopmode` 编译两次，确认无 error、无 Undefined control sequence，记下页数。失败自行修复直到成功。
- 最终回复仅简短汇报：文件名、页数、遇到的问题。

## 试卷规范（模拟卷A/B/C）
- 首页标题块：课程、期末模拟试卷X、120分钟、满分100、闭卷、范围、不含第4/9章。
- 每个单选前一行写 `% D:easy|medium|hard`（约 40/40/20）。简答后 `\vspace{3.2cm}`，论述后 `\vspace{10cm}`，案例每小问后 `\vspace{3.2cm}`；论述与案例各 `\newpage` 开始；末尾 `\newpage\section*{草稿区}\mbox{}`。试卷不含答案/评分标准。
- 答案文件(`模拟卷X_答案.tex`)：10道单选逐项解析（正确项+其余三项为何错）；简答/论述/案例给评分点与分值分配；论述给参考思路(不唯一)。
- A/B/C 之间主题不重叠：A=第1-3章+业务战略基础；B=业务战略深入+多元化+纵向一体化；C=国际化+推进方式(并购/联盟)+跨章综合。
