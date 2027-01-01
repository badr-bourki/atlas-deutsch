// الوضع الأبيض/الداكن قبل أول رسم (ملف خارجي باش CSP ما تحتاجش unsafe-inline للسكربتات).
// الوضع الأبيض/الداكن قبل أول رسم: اختيار الطالب المحفوظ أولًا، ثم تفضيل النظام.
(function () {
  var t = "light";
  try {
    t = localStorage.getItem("atlas-theme");
    if (t !== "light" && t !== "dark") {
      t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
  } catch (e) { t = "light"; }
  document.documentElement.dataset.theme = t;
  var d = "classic";
  try { d = localStorage.getItem("atlas-design") === "peak" ? "peak" : "classic"; } catch (e) { d = "classic"; }
  document.documentElement.dataset.design = d;
  document.documentElement.style.background = d === "peak"
    ? (t === "dark" ? "#160409" : "#fbf6ee")
    : (t === "dark" ? "#071c30" : "#ffffff");
  var m = document.getElementById("theme-color-meta");
  if (m) m.setAttribute("content", d === "peak" ? (t === "dark" ? "#1a060b" : "#fbf6ee") : (t === "dark" ? "#06182b" : "#ffffff"));
})();
