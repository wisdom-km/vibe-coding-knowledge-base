# 流记 · 当一个聊天框真的能改账

2026-12 下旬至 2027-01-02 · [源码快照](https://github.com/wisdom-km/FlowBook/tree/v1.1.0) · [合并记录](https://github.com/wisdom-km/FlowBook/pull/29) · [Android 发布页](https://github.com/wisdom-km/FlowBook/releases/tag/v1.1.0)

Expo / React Native、TypeScript、SQLite。产品内测过 DeepSeek 与 Kimi 的兼容接口，后期重点验证 Kimi K3.2 Flash。开发以分阶段交付、独立复测与用户真机反馈交替进行。

用户问过两个改变了走向的问题。一是换个说法还认不认，二是如果模型操作不了，能不能交给代码。最终要守住的是用户没同意的操作不发生，自己做过的操作能查、能改、能恢复。

1. [我们到底在做账本，还是另一个日历？](01-product-and-architecture.md)
2. [“明天”到底是谁算的](02-from-regex-to-tools.md)
3. [两个账户各还了二十，哪一笔改成三十](03-ai-action-safety.md)
4. [离线全绿，换种说法却失败](04-real-model-evaluation.md)
5. [为什么总数正确还要逐笔查](05-financial-correctness.md)
6. [截图里没有下一次点击](06-mobile-ui-and-device-feedback.md)
7. [恢复白屏时只剩五笔，什么时候才算丢账](07-backup-and-disaster-recovery.md)
8. [两个人都说通过，到底是哪一版](08-agent-collaboration.md)
9. [版本号升了，业务包没换](09-release-and-distribution.md)
10. [下一个项目，先保留哪三件事](10-reflection.md)

## 证据怎么看

章节把对话与本地验收记录整理成叙述，指令有简化，示例用合成数据。每章链接固定版本的相关实现或测试，链接不等于每次历史运行的公开日志。例行测试、真实模型、隔离设备和用户反馈分开记录。v1.1.0 发布时本地 679 项通过，不能把这个数当作模型答对的次数。

想把方法带去别的项目，可以从 [专题 14–21](../../lessons/README.md) 和 [可复用的任务指令](../../prompts/README.md) 进入。
