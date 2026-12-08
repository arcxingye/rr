// 外壳页按 ?p= 选诱饵页；没有参数（或参数不认识）就留在默认的 18 岁页
(function () {
    var MAP = {
        src: "src/",
        src2: "src/b/",
        src3: "src/c/",
        src4: "src/d/",
        verify: "verify/",
        player: "player/",
        doc: "doc/",
        album: "album/",
        loading: "loading/",
        live: "live/",
        chat: "Random/m/c/",
        wheel: "Random/m/s/",
        countdown: "Random/m/t/"
    };

    var p = "";
    try {
        p = (new URLSearchParams(location.search)).get("p") || "";
    } catch (e) {
        var m = location.search.match(/[?&]p=([^&]+)/);
        p = m ? decodeURIComponent(m[1]) : "";
    }
    p = p.toLowerCase();
    if (!p || p === "src" || !MAP[p]) return;

    var f = document.querySelector("iframe");
    if (!f) return;

    // 从脚本自己的地址推站点根，兼容 /rr/ 和镜像的 /
    var me = document.currentScript;
    var root = me && me.src ? me.src.replace(/assets\/pick\.js(\?.*)?$/, "") : "/";
    f.src = root + MAP[p];
})();
