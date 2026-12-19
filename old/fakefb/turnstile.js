// 가짜 Turnstile: 사람 확인을 건너뜀(시안 비교용)
window.turnstile = { render: function (el, o) { o = o || {}; setTimeout(function () { o.callback && o.callback("fake-token"); }, 0); return "fake"; }, reset: function () {}, remove: function () {}, getResponse: function () { return "fake-token"; }, execute: function () {} };
document.querySelectorAll(".cf-turnstile").forEach(function (el) { el.textContent = ""; });
