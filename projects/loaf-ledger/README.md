# 留期（loaf-ledger）

一台手机、一个店。拍包装，认品名和日期，人核对之后写入这台手机的 SQLite。桌面名字叫留期。避坑记录从 0.2.33 写到已发布的 v0.2.57（versionCode 59）。中间三十多个小版本，账里已经是进过货的真数据。

代码在 [wisdom-km/loaf-ledger](https://github.com/wisdom-km/loaf-ledger)。店主向的现象和落点在 [避坑手册](https://github.com/wisdom-km/loaf-ledger/blob/main/docs/pitfalls.md)，开工勾选在 [起手清单](https://github.com/wisdom-km/loaf-ledger/blob/main/docs/new-project-checklist.md)。这里只记当时为什么这么定、后来为什么返工。

Kotlin，Jetpack Compose。规则在不认识 Android 的 `core`。SQLite、照片、闹铃、火山方舟在适配器。`composition` 是唯一装配处。界面不写 SQL，也不发请求。一个源文件不超过 400 行，由测试拦住。没有账号、云同步、收银、多店。

小期是底栏里的文字助手。早期回一声「好」也要思考约 8 秒，思维链大约 1611 字；十一种货挤在一行。到 0.2.55～0.2.56，整句确认本地立刻回、不发网络，货架数字由代码先算。2026-12-20 在 OPPO 上，结构化回答大约 1.3～3 秒出字。

几件锁过的决定：SQLite 停在版本 5；下架原因和手动分类走旁路 JSON；换机文件是 `.loaf`，认文件头不认后缀，只压包里的副本。

## 按主题读

1. [真实数据之后，表停在哪](01-architecture-and-data.md)
2. [小期从抽风到稳答](02-ai-harness-evolution.md)
3. [三十多版之后如果重来](03-reflection.md)

换项目还能用的判断在 [lessons](../../lessons/README.md)。Android 真机坑在 [android-compose-rom.md](../../tools/android-compose-rom.md)。

到这篇写下时仍未单独演练，这里也不写成通过：多日锁屏响铃压测，完整双机换机，数据库从 1 到 5 再覆盖装回旧包。
