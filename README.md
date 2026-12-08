# rickroll

[起始页](https://arcxingye.github.io/rr/)
|
[目标页](https://xingye.me/game)
|
[二维码生成](https://arcxingye.github.io/rr/qrcode/)

国内平台会拦链接，所以传播页套了好几层，被拦就换页面和路径。

注意：这只是二次元随机背景图 + rickroll，仓库起名 rr 是为了别太显眼。

## 页面

首页 `index.html` 是卡片目录，每页一个子路径：

| 路径 | 长相 |
| --- | --- |
| `/src` | 18 岁确认，「未满」回首页 |
| `/verify` | Cloudflare 人机验证 |
| `/player` | 视频站播放器 |
| `/doc` | 网盘分享 |
| `/loading` | 加载中转圈 |
| `/live` | 直播间 |
| `/album` | 图集九宫格 |
| `/Random/m/c` | 微信群聊卡片 |
| `/Random/m/s` | 幸运转盘（有前摇） |
| `/Random/m/t` | 开播倒计时 |

除 `/src` 外都共用 `assets/trap.js`：点一下全屏播放，结束后跳 `/qrcode`。加页面就写 `<body data-trap="名字">`，要淡出的容器加 `data-hide`。

全站 21 种语言，按浏览器语言自动切换：中、英、日、韩、俄、西、葡、法、德、意、阿、印地、印尼、越、泰、土、波、荷、乌、波斯、希伯来。翻译在 `assets/i18n/<lang>.js`，没命中就保持中文；调试时加 `?lang=ja`。

`/Random/a1.html` 那 150 个老外壳全部指向 `/src`，外流的 `/Random/c22` 就是其中之一，别再动。`/Random/d1`–`d10` 也默认 `/src`，可以用 `?p=` 换页面。

`/src` 有 3 款换肤版：`/src/b`、`/src/c`、`/src/d`，落地页用 `?p=src2|src3|src4` 选择。

## 二维码

`/qrcode` 本地生成，不经过第三方。背景可用随机图源、上传图或纯色。

默认目标是随机落地目录（`/p/xxxxx/`、`/2026/09/xxxxx/`、`/xxxxx/` 三种形状），一层 iframe 转到 `/src`，返回 200。想更没规律就切「裸路径」，靠 `404.html` 兜底。

「怎么写」可以换 URL 的字符串而不换页面：查询串、`#` 假路径、百分号编码、点段、混合。按整条 URL 拉黑就失效了。混合里还掺了域名大写、`:443`、去 `.html` 后缀。

「站点」可以在 GitHub / CF / Netlify / Vercel 之间切，也能随机；切完生成的二维码就指向那个镜像，路径规则完全一样。

`python gen_tokens.py 40` 重新生成落地目录和 `assets/tokens.js`。

落地页支持 `?p=` 指定页面：`?p=verify|player|doc|album|loading|live|chat|wheel|countdown`，不带参数就是 `/src` 的 18 岁页。二维码页的「页面」下拉会直接生成带参数的链接，下面有实时预览。

统计统一走 `assets/ga.js`：把里面的 `GA_ID` 换成 GA4 的 `G-` 开头 ID 即可。只记顶层页面，外壳 iframe 不重复计数；国内直连加载不了 Google，只能统计到海外和挂梯子的部分。

累计上当总次数：

![rickroll](https://count.getloli.com/get/@rickroll)
