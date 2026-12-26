/* Demoläge för inspelning åt App Review. Laddas bara i simulatorbygget. */
(function () {
  const $ = (s) => document.querySelector(s);
  const W = (ms) => new Promise((r) => setTimeout(r, ms));
  const dot = document.createElement("div");
  dot.style.cssText = "position:fixed;z-index:99999;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.55);box-shadow:0 0 0 3px rgba(78,64,59,.55);pointer-events:none;opacity:0;transform:scale(.6);transition:opacity .18s,transform .25s";
  document.addEventListener("DOMContentLoaded", () => document.body.appendChild(dot));

  async function show(el) {
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    await W(700);
  }
  async function tap(sel, click = true) {
    const el = typeof sel === "string" ? $(sel) : sel;
    if (!el) { console.log("demo: missing", sel); return; }
    await show(el);
    const r = el.getBoundingClientRect();
    dot.style.left = r.left + r.width / 2 + "px";
    dot.style.top = r.top + r.height / 2 + "px";
    dot.style.opacity = "1"; dot.style.transform = "scale(1)";
    await W(350);
    if (click) el.click();
    await W(250);
    dot.style.opacity = "0"; dot.style.transform = "scale(.6)";
    await W(500);
  }
  async function pain(v) {
    const s = $("#pain");
    await tap(s, false);
    s.value = v;
    s.dispatchEvent(new Event("input", { bubbles: true }));
    s.dispatchEvent(new Event("change", { bubbles: true }));
    await W(900);
  }
  async function scrollBy(px, ms = 1200) {
    const sc = document.scrollingElement, s = sc.scrollTop, t0 = performance.now();
    await new Promise((res) => {
      (function f(n) {
        const k = Math.min(1, (n - t0) / ms);
        sc.scrollTop = s + px * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
        k < 1 ? requestAnimationFrame(f) : res();
      })(t0);
    });
    await W(300);
  }

  async function run() {
    await W(3000);
    // Dagens incheckning
    await pain(6); await pain(5); await pain(4);
    await tap("#areabox summary"); await tap("#areas .chip:nth-child(4)"); await tap("#areas .chip:nth-child(5)"); await tap("#areabox summary");
    await tap("#planbox summary");
    await tap("#ptime [data-v='10']"); await tap("#pplace [data-v='c']"); await tap("#pneed [data-v='m']");
    await W(800);
    // Dagens pass
    await tap("#save-pass"); await W(2500);
    await scrollBy(320); await W(800);
    await tap(".ex.fx"); await W(1800); await tap(".ex.fx");
    // Spelaren
    await tap("#start"); await W(1500);
    await tap("#pgo"); await W(6000);
    await tap("#pclose"); await W(1200);
    // Dagbok och Lugn
    await tap("nav [data-v='diary']"); await W(2500);
    await tap("nav [data-v='calm']"); await W(3000);
    // Statistik och rapport
    await tap("nav [data-v='stat']"); await W(2500);
    await scrollBy(500); await W(1200);
    await tap("#rep-open"); await W(3000);
    const rep = $("#report");
    if (rep) { rep.scrollTo({ top: 500, behavior: "smooth" }); await W(2500); }
    await tap("#rep-close"); await W(1000);
    // Inställningar och data
    await tap("#gear"); await W(2500);
    const del = $("#d-del"); if (del) { await show(del); await W(1500); await tap(del); await W(2000); }
    await tap("#set-close"); await W(800);
    await tap("nav [data-v='log']"); await W(3000);
    console.log("demo: done");
  }
  window.addEventListener("load", () => {
    let n = 0; try { n = +localStorage.getItem("demoBoot") || 0; localStorage.setItem("demoBoot", n + 1); } catch (e) {}
    if (n >= 1) run(); // första starten värmer bara upp simulatorn
  });
})();
