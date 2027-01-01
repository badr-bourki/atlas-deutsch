// الوضع الأبيض/الداكن قبل أول رسم (ملف خارجي باش CSP ما تحتاجش unsafe-inline للسكربتات).
// اختيار الطالب المحفوظ أولًا، ثم تفضيل النظام.
(function () {
  var t = "light";
  try {
    t = localStorage.getItem("atlas-theme");
    if (t !== "light" && t !== "dark") {
      t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    // المظهر الثاني حُذف: نظّف اختياره القديم حتى يعود الجميع للمظهر الأساسي
    localStorage.removeItem("atlas-design");
  } catch (e) { t = "light"; }
  document.documentElement.dataset.theme = t;
  document.documentElement.style.background = t === "dark" ? "#071c30" : "#ffffff";
  var m = document.getElementById("theme-color-meta");
  if (m) m.setAttribute("content", t === "dark" ? "#06182b" : "#ffffff");
})();
