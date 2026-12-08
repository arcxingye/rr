"""生成随机路径的落地目录

每个目录是一个只含 iframe 的壳，指向某个伪装页：
- URL 形如 /rr/k3m2p/ ，GitHub Pages 走 index.html，返回 200
- 静态 HTML 里看不到视频地址，rickroll 还隔一层
- 目录名随机、不成序列，没法按规律枚举
- 路径形状也随机：/rr/p/k3m2p/、/rr/2026/09/k3m2p/ 混着来，
  免得整批链接都是同一个模子

python gen_tokens.py [数量]
"""
import os
import random
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
CHARS = "abcdefghijkmnpqrstuvwxyz23456789"
# 18 岁确认那道门是最强的钩子，新造的落地一律走它。
# 换口味的那组是固定的：Random/d1-d10 外壳和 404.html 的兜底池，
# 它们轮换到 verify/player/doc/album/loading/live/m 这些页。
PRIMARY = "src/"
# 前置段，装成目录结构
WORDS = ["p", "v", "s", "n", "m", "id", "go", "x"]

SHELL = """<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<script src="{up}assets/ga.js"></script>
<meta name="viewport" content="width=device-width, user-scalable=no, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0">
<meta name="robots" content="noindex">
<title>{title}</title>
<style type="text/css">
html,body{{margin:0;width:100%;height:100%;overflow:hidden;overscroll-behavior:none}}
iframe{{display:block;border:0;width:100%;height:100%}}
</style>
</head>
<body style="height:100%">
<iframe id="iframeId" allowfullscreen src="{target}"></iframe>
<img src="https://count.getloli.com/get/@rickroll" style="display:none">
<script src="{up}assets/pick.js"></script>
</body>
</html>
"""

# 落地页的标题也跟着伪装页走，别统一成一个
TITLES = {
    "src/": "您是否已满18岁",
    "verify/": "正在验证…",
    "player/": "【MAD】三分钟看完这个夏天",
    "doc/": "网盘分享 - 提取码 4k2d",
    "album/": "图集 · 9 张",
    "loading/": "正在加载…",
    "live/": "直播 · 正在进入直播间",
    "Random/m/c/": "闲聊群 (128)",
    "Random/m/s/": "幸运大转盘",
    "Random/m/t/": "距离开场还有",
}


def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 40
    rng = random.Random()

    used = set(os.listdir(ROOT)) | {"Random", "assets", "Image"}
    names = []
    while len(names) < n:
        t = "".join(rng.choice(CHARS) for _ in range(5))
        if t in used:
            continue
        used.add(t)
        names.append(t)

    for i, name in enumerate(names):
        # 落地一律 18 岁页，d 组外壳和 404 才轮换换口味
        target = PRIMARY
        # 三种形状：平铺 / 一层前缀 / 年月归档
        shape = rng.random()
        if shape < 0.4:
            segs = [name]
        elif shape < 0.75:
            segs = [rng.choice(WORDS), name]
        else:
            segs = [str(rng.choice([2024, 2025, 2026])), "%02d" % rng.randint(1, 12), name]

        d = os.path.join(ROOT, *segs)
        os.makedirs(d, exist_ok=True)
        # 上溯回仓库根，target 本身就是相对根写的
        rel = "../" * len(segs) + target
        with open(os.path.join(d, "index.html"), "w", encoding="utf-8", newline="\n") as f:
            f.write(SHELL.format(target=rel, title=TITLES[target], up="../" * len(segs)))
        names[i] = "/".join(segs)

    with open(os.path.join(ROOT, "assets", "tokens.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write("// 由 gen_tokens.py 生成，配合目录里各自的 index.html 使用\n")
        f.write("window.RR_TOKENS = " + repr(names).replace("'", '"') + ";\n")

    print("generated", len(names))


if __name__ == "__main__":
    main()
