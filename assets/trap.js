/* 陷阱页共用的开播逻辑
 *
 * 用法：页面 <body data-trap="名字">，随便挑个容器写 data-hide，再引这个脚本。
 * 第一次点击/触摸 → 全屏 + 新建 <video> 铺满 → 播完跳二维码页。
 *
 * 视频地址在运行时才拼出来，静态 HTML 里搜不到完整 mp4，
 * 也就搜不到 "rickroll"。同理，跳转目标用站点根目录 + 一段路径算出，
 * 页面放在哪一层都不会断。
 */
(function () {
    "use strict";

    var HOST = "vdse.bdstatic";
    var TAIL = "192d9a98d782d9c74c96f09db9378d93";
    var NEXT = "qrcode";

    var started = false;
    var jumped = false;

    function videoSrc() {
        // 域名和扩展名也拆开，grep 任何一个片段都拼不出来
        return ["https://", HOST, ".", "com", "/", TAIL, ".", "mp4"].join("");
    }

    function nextURL() {
        var p = location.pathname;
        // 部署在 /rr/ 下：回到 /rr/ 再拼；本地直开就回站点根
        var i = p.lastIndexOf("/rr/");
        var root = i >= 0 ? location.origin + p.slice(0, i + 4) : location.origin + "/";
        return root + NEXT;
    }

    function goNext() {
        if (jumped) return;
        jumped = true;
        location.href = nextURL();
    }

    function goFull() {
        var el = document.documentElement;
        var fn = el.requestFullscreen || el.mozRequestFullScreen ||
            el.webkitRequestFullscreen || el.msRequestFullscreen;
        if (!fn) return;
        try {
            var p = fn.call(el);
            // 桌面浏览器经常拒绝全屏，别让它冒成未捕获的 rejection
            if (p && p.catch) p.catch(function () {});
        } catch (e) {}
    }

    function start() {
        if (started) return;
        started = true;

        // 各页可以先听 trap:start 演自己的过场
        document.dispatchEvent(new CustomEvent("trap:start"));

        // data-trap-delay：过场演够了再盖视频
        var delay = parseInt(document.body.getAttribute("data-trap-delay"), 10) || 0;
        if (delay > 0) setTimeout(begin, delay);
        else begin();
    }

    function begin() {
        var shell = document.querySelectorAll("[data-hide]");

        var v = document.createElement("video");
        v.className = "scare";
        v.setAttribute("playsinline", "");
        v.setAttribute("webkit-playsinline", "");
        v.playsInline = true;
        v.setAttribute("preload", "auto");
        document.body.appendChild(v);

        v.addEventListener("ended", goNext);
        // 编码不支持、CDN 挂了、被网络拦了：别把人留在黑屏里
        v.addEventListener("error", goNext);
        v.addEventListener("click", goFull);

        v.src = videoSrc();
        var p = v.play();
        if (p && p.catch) p.catch(goNext);

        // 起来了却一直没有进度
        setTimeout(function () {
            if (!jumped && v.currentTime < 0.2) goNext();
        }, 6000);

        goFull();
        for (var i = 0; i < shell.length; i++) shell[i].classList.add("gone");
    }

    // 整页可点，不用瞄准
    document.addEventListener("click", start);
    document.addEventListener("touchstart", start, { passive: true });
    document.addEventListener("keydown", function (e) {
        if (e.key === " " || e.key === "Enter") start();
    });

    // 遮罩退场与视频共用的样式，各页不用重复写
    var css = document.createElement("style");
    css.textContent =
        ".gone{opacity:0}" +
        "@keyframes trapIn{from{opacity:0}}" +
        "video.scare{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;" +
        "background:#000;z-index:9;animation:trapIn .4s ease}" +
        "video.scare::-webkit-media-controls-enclosure{display:none!important}";
    document.head.appendChild(css);

    window.__trapStart = start;
})();
