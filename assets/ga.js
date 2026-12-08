// GA4 统一入口：只改下面这一行
// 在 GA4 后台「管理 → 数据流 → 网站」里复制 Measurement ID（G- 开头）
(function () {
    var GA_ID = "G-QHPFZCE8VR";

    // 占位符不发请求，避免上线前空跑
    if (!/^G-[A-Z0-9]{6,}$/.test(GA_ID) || GA_ID.indexOf("XXXX") >= 0) return;

    // 外壳 iframe 里的页面不重复计数，只记顶层真实入口
    try {
        if (window.top !== window.self) return;
    } catch (e) {}

    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
})();
