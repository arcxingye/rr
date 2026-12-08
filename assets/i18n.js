// 自动跟随浏览器语言；页面先用中文渲染，命中翻译后原地替换。
// 语言包在 assets/i18n/<lang>.js，按需加载，不命中就保持中文。
(function () {
    var SUPPORTED = ["en", "ja", "ko", "ru", "es", "pt", "fr", "de", "it", "ar",
        "hi", "id", "vi", "th", "tr", "pl", "nl", "uk", "fa", "he"];
    var RTL = { ar: 1, he: 1, fa: 1 };

    function pick() {
        var q = "";
        try {
            q = (new URLSearchParams(location.search)).get("lang") || "";
        } catch (e) {}
        if (q) return q.toLowerCase().split("-")[0];

        var list = navigator.languages && navigator.languages.length
            ? navigator.languages
            : [navigator.language || "en"];
        for (var i = 0; i < list.length; i++) {
            var base = String(list[i] || "").toLowerCase().split("-")[0];
            if (base === "zh") return "zh";
            if (SUPPORTED.indexOf(base) >= 0) return base;
        }
        return "en";
    }

    var LANG = pick();
    // 动态文字用：语言包没到或没这个词就原样返回
    window.RR_T = window.RR_T || function (s) { return s; };
    if (LANG === "zh" || LANG === "zh-hans" || LANG === "zh-hant") return;

    var me = document.currentScript;
    var base = me && me.src
        ? me.src.replace(/assets\/i18n\.js(\?.*)?$/, "")
        : "/";

    function walk(root, dict) {
        var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode: function (n) {
                var p = n.parentNode;
                if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(p.nodeName)) {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        var nodes = [];
        while (tw.nextNode()) nodes.push(tw.currentNode);
        nodes.forEach(function (n) {
            var raw = n.nodeValue;
            var m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
            if (!m) return;
            var key = m[2];
            if (dict[key] !== undefined) n.nodeValue = m[1] + dict[key] + m[3];
        });
    }

    function apply(dict) {
        if (!dict) return;

        var title = document.title.trim();
        if (dict[title] !== undefined) document.title = dict[title];

        walk(document.body, dict);

        var attrs = ["placeholder", "title", "aria-label", "alt"];
        var els = document.querySelectorAll("[placeholder],[title],[aria-label],[alt]");
        Array.prototype.forEach.call(els, function (el) {
            attrs.forEach(function (a) {
                var v = el.getAttribute(a);
                if (v && dict[v] !== undefined) el.setAttribute(a, dict[v]);
            });
        });

        // 被 <b> 切断的整句，只能整段换 HTML
        Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-block]"), function (el) {
            var k = "__" + el.getAttribute("data-i18n-block");
            if (dict[k] !== undefined) el.innerHTML = dict[k];
        });

        if (RTL[LANG]) {
            document.documentElement.dir = "rtl";
            document.documentElement.classList.add("rtl");
        }
        document.documentElement.lang = LANG;

        window.RR_T = function (s) {
            if (dict[s] !== undefined) return dict[s];
            var en = window.RR_LANG && window.RR_LANG.en;
            if (en && en[s] !== undefined) return en[s];
            return s;
        };
        try {
            document.dispatchEvent(new Event("rr:i18n"));
        } catch (e) {}
    }

    var s = document.createElement("script");
    s.src = base + "assets/i18n/" + LANG + ".js";
    s.onload = function () {
        var pack = window.RR_LANG && window.RR_LANG[LANG];
        try {
            apply(pack);
        } catch (e) {}
    };
    document.head.appendChild(s);
})();
