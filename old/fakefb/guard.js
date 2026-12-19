// 시안 비교용 보호막: 같은 사이트와 글꼴·라이브러리 CDN 말고는 아무 데도 요청하지 않음.
(function () {
  var OK = ["cdn.jsdelivr.net", "cdnjs.cloudflare.com", "code.jquery.com", "fonts.googleapis.com", "fonts.gstatic.com"];
  function fakeBody(u) {
    if (/__fake_ext\/ip/.test(u)) return { ip: "192.0.2.10" };
    if (/__fake_ext\/holidays/.test(u)) return [];
    return { ok: true, success: true, fake: true };
  }
  function allowed(u) { try { var x = new URL(u, location.href); return x.origin === location.origin || OK.indexOf(x.hostname) >= 0; } catch (e) { return false; } }
  var real = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var u = typeof input === "string" ? input : input && input.url;
    if (/__fake_(bridge|ext)/.test(u)) return Promise.resolve(new Response(JSON.stringify(fakeBody(u)), { status: 200, headers: { "Content-Type": "application/json" } }));
    if (!allowed(u)) { console.warn("[fake] 막은 요청:", u); return Promise.reject(new TypeError("blocked in fake copy")); }
    return real(input, init);
  };
  var open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u) { if (!allowed(u)) throw new Error("blocked in fake copy: " + u); return open.apply(this, arguments); };
  if (navigator.sendBeacon) navigator.sendBeacon = function () { return false; };
})();
