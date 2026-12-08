// 18+ 确认页的共用行为：接受后全屏播放，结束/失败去二维码；拒绝去游戏页
(function () {
    var overlay = document.getElementById("overlay");
    var video = document.getElementById("video");
    var accept = document.getElementById("accept-button");
    var decline = document.getElementById("decline-button");
    var QR = "../../qrcode/";
    var jumped = false;

    // 地址在运行时拼，静态 HTML 里不留完整 mp4
    if (video) {
        video.src = "https://vdse.bdstatic.com/" +
            "192d9a98d782d9c74c96f09db9378d93" + ".mp4";
    }

    function goQr() {
        if (jumped) return;
        jumped = true;
        window.location.href = QR;
    }

    function fullscreen() {
        var d = document.documentElement;
        var req = d.requestFullscreen || d.webkitRequestFullscreen ||
            d.mozRequestFullScreen || d.msRequestFullscreen;
        if (!req) return;
        try {
            var p = req.call(d);
            if (p && p.catch) p.catch(function () {});
        } catch (e) {}
    }

    function onAccept(e) {
        if (e) e.preventDefault();
        if (!overlay || !video) return;
        overlay.hidden = true;
        video.style.visibility = "visible";
        var p = video.play();
        if (p && p.catch) p.catch(goQr);
        setTimeout(function () {
            if (!jumped && video.currentTime < 0.2) goQr();
        }, 6000);
        fullscreen();
    }

    function onDecline(e) {
        if (e) e.preventDefault();
        var url = "https://xingye.me/game/";
        var a = document.createElement("a");
        a.href = url;
        a.target = "_top";
        a.rel = "noreferrer";
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }

    if (video) {
        video.addEventListener("ended", goQr);
        video.addEventListener("error", goQr);
    }
    if (accept) accept.addEventListener("click", onAccept);
    if (decline) decline.addEventListener("click", onDecline);
})();
