# rickroll

[原仓库](https://github.com/Hisuifeng/cheat)
|
[起始页](https://arcxingye.github.io/rr/)
|
[目标页](https://xingye.me/game)
|
[二维码生成](https://arcxingye.github.io/rr/qrcode)
|
[全部页面](https://arcxingye.github.io/rr/pages)

鉴于国内严格的url审核，用于传播的页面套娃了，如有国内平台拦截情况，就会更改页面及链接

注意：这只是二次元随机背景图+rickroll，仓库起名rr是因为不能让pages链接太明显

## 二维码

`qrcode.html` 是唯一的发布页：背景可以用随机图源、上传的图片或纯色，直接右键保存。二维码只在这个页面本地生成，不经过任何第三方。

链接默认指向随机**落地页**：仓库里 40 个五位随机目录，每个 `index.html` 只套一层 iframe 转去某个伪装页，返回 200，也看不出目标。想更没规律就切「裸随机路径」，靠 `404.html` 兜底再随机拐弯。

## 页面

`pages.html` 是索引页，第一张是老的 18 岁确认页（`src.html`，点「未满」去小游戏），其余都是「点一下全屏开播，播完跳二维码」，共用 `assets/trap.js`：

| 页面 | 长什么样 |
| --- | --- |
| `src.html` | 18 岁确认，「未满」跳小游戏 |
| `verify.html` | Cloudflare 人机验证 |
| `player.html` | 视频站播放器 |
| `doc.html` | 网盘分享 |
| `album.html` | 图集九宫格 |
| `loading.html` | 加载中转圈 |
| `live.html` | 直播间 |
| `Random/m/c.html` | 微信群聊卡片 |
| `Random/m/s.html` | 幸运转盘（有前摇） |
| `Random/m/t.html` | 开播倒计时 |

加新页面：`<body data-trap="名字">`，想淡出的容器写 `data-hide`，引 `assets/trap.js` 即可。`data-trap-delay` 可以先演自己的过场。

视频地址在运行时拼，静态 HTML 里搜不到完整的 `.mp4`；播放失败、被拦、六秒没进度都会直接跳走。

`python gen_tokens.py 40` 重新生成随机落地目录和 `assets/tokens.js`。

累计上当总次数：

![rickroll](https://count.getloli.com/get/@rickroll)
