# Prompts

这里只放真正用过、能整段复制的短指令。方括号换成这个项目的事实。不要在里面贴密钥、真实姓名或手机号。

什么时候用、怎么填、会拿回什么，写在每篇开头的两句里。复制围栏里的正文，不要把标题一起贴给模型。

从 DirectorDesk 收进来的：

| 文件 | 什么时候用 |
| --- | --- |
| [dev-map-first.md](architecture/dev-map-first.md) | 跨很多场对话。先读仓库地图，再改代码 |
| [advice-intake.md](architecture/advice-intake.md) | 刚咨询完。只整理文档，先别改代码 |
| [ia-slot-orders.md](architecture/ia-slot-orders.md) | 改界面。点名槽位，别说「专业一点」 |

从留期抽出来、去掉业务名的：

| 文件 | 什么时候用 |
| --- | --- |
| [product-closure-review.md](architecture/product-closure-review.md) | 写第一行代码之前。先问闭环和防漏，拿回一张「已定 / 还没定」的表 |
| [chat-harness-spec.md](ai-harness/chat-harness-spec.md) | 给产品加一个对着用户说话的对话框。先评审流程，再实现 |

还可以按场景往 `debugging/`、`refactor/` 这些目录里加。
