# rickroll

[起始页](https://arcxingye.github.io/rr/)
|
[目标页](https://xingye.me/game)
|
[二维码生成](https://arcxingye.github.io/rr/qrcode/)

鉴于国内严格的url审核，用于传播的页面套娃了，如有国内平台拦截情况，就会更改页面及链接

注意：这只是二次元随机背景图+rickroll，仓库起名rr是因为不能让pages链接太明显

## 结构

首页 `index.html` 是目录，每页一个子路径：

| 路径 | 长什么样 |
| --- | --- |
| `/src` | 18 岁确认，「未满」跳小游戏 |
| `/verify` | Cloudflare 人机验证 |
| `/player` | 视频站播放器 |
| `/doc` | 网盘分享 |
| `/loading` | 加载中转圈 |
| `/live` | 直播间 |
| `/album` | 图集九宫格 |
| `/Random/m/c` | 微信群聊卡片 |
| `/Random/m/s` | 幸运转盘（有前摇） |
| `/Random/m/t` | 开播倒计时 |

`/Random/a1.html` 那批老外壳还能用，现在都指向 `/src`，清单在 `Random/` 下。
除了 `/src`，其余各页共用 `assets/trap.js`：点一下全屏开播，播完跳 `/qrcode`。加新页面就是 `<body data-trap="名字">`，想淡出的容器写 `data-hide`，再引这个脚本。`data-trap-delay` 可以先演自己的过场。

视频地址在运行时拼，静态 HTML 里搜不到完整的 `.mp4`；播放失败、被拦、六秒没进度都会直接跳走。

## 二维码

`qrcode/` 是唯一的发布页：背景可以用随机图源、上传的图片或纯色，直接右键保存。二维码只在这个页面本地生成，不经过任何第三方。

链接默认指向随机**落地页**：仓库里 40 个随机目录，`index.html` 只套一层 iframe 转去某个伪装页，返回 200，也看不出目标。目录形状有三种（`/p/xxxxx/`、`/2026/09/xxxxx/`、`/xxxxx/`），不想有规律就切「裸路径」，靠 `404.html` 兜底。

`python gen_tokens.py 40` 重新生成随机落地目录和 `assets/tokens.js`。

累计上当总次数：

![rickroll](https://count.getloli.com/get/@rickroll)
