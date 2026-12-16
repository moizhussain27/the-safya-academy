/* =========================================================
   THE SAFYA ACADEMY — Scratch Course Page Interactive Widgets
   Loaded only on courses/scratch.html. Zero unused JS elsewhere.
   ========================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Hero: subtle 3D tilt ---------- */
  var heroVisual = $(".hero-visual");
  var editor = $("#heroEditor");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (heroVisual && editor && finePointer && !reduceMotion) {
    var raf = null;
    heroVisual.addEventListener("mousemove", function (e) {
      var r = heroVisual.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        editor.style.transform =
          "rotateY(" + (-7 + x * 8).toFixed(2) + "deg) rotateX(" + (4 - y * 6).toFixed(2) + "deg)";
      });
    });
    heroVisual.addEventListener("mouseleave", function () { editor.style.transform = ""; });
  }

  /* ---------- Hero: score ticks when Pip reaches the star ---------- */
  var heroStar = $(".hero-star");
  var heroScore = $("#heroScore");
  if (heroStar && heroScore && !reduceMotion) {
    var hs = 0;
    var tick = function () {
      setTimeout(function () {
        hs = hs >= 99 ? 1 : hs + 1;
        heroScore.textContent = hs;
      }, 1550);
    };
    heroStar.addEventListener("animationstart", tick);
    heroStar.addEventListener("animationiteration", tick);
  }

  /* ---------- Projects: accessible tabs ---------- */
  var tabs = $$(".proj-tab");
  function activateTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) {
        panel.hidden = !on;
        panel.classList.toggle("is-active", on);
      }
    });
    if (focus) tab.focus();
    if (tab.parentNode && tab.parentNode.scrollWidth > tab.parentNode.clientWidth) {
      tab.parentNode.scrollTo({ left: tab.offsetLeft - 8, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { activateTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var idx = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") idx = (i + 1) % tabs.length;
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") idx = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") idx = 0;
      if (e.key === "End") idx = tabs.length - 1;
      if (idx !== null) { e.preventDefault(); activateTab(tabs[idx], true); }
    });
  });

  /* ---------- Projects: playable "Star Catcher" ---------- */
  var playStar = $("#playStar");
  var playStage = $("#playStage");
  if (playStar && playStage) {
    var score = 0;
    var best = 0;
    try { best = parseInt(localStorage.getItem("safya-best") || "0", 10) || 0; } catch (e) {}
    var bestEl = $("#playBest");
    if (bestEl) bestEl.textContent = best;
    var hints = [
      "Nice! Keep going…",
      "You’re fast!",
      "Great reflexes!",
      "That’s how a game works: click → score changes!"
    ];
    playStar.addEventListener("click", function () {
      score += 1;
      $("#playScore").textContent = score;
      if (score > best) {
        best = score;
        if (bestEl) bestEl.textContent = best;
        try { localStorage.setItem("safya-best", String(best)); } catch (e) {}
      }
      var plus = document.createElement("span");
      plus.className = "score-plus";
      plus.textContent = "+1";
      plus.style.left = playStar.style.left || "50%";
      plus.style.top = playStar.style.top || "50%";
      plus.style.transform = "translate(-50%, -100%)";
      playStage.appendChild(plus);
      setTimeout(function () { plus.remove(); }, 800);

      var x = 10 + Math.random() * 80;
      var y = 22 + Math.random() * 56;
      playStar.style.left = x + "%";
      playStar.style.top = y + "%";
      playStar.classList.remove("pop");
      void playStar.offsetWidth;
      playStar.classList.add("pop");
      $("#playHint").textContent = hints[Math.min(Math.floor(score / 4), hints.length - 1)];
    });
  }

  /* ---------- Projects: generate the pen-art pattern ---------- */
  var spiro = $("#spiro");
  if (spiro) {
    var NS = "http://www.w3.org/2000/svg";
    for (var i = 0; i < 12; i++) {
      var el = document.createElementNS(NS, "ellipse");
      el.setAttribute("cx", "52"); el.setAttribute("cy", "0");
      el.setAttribute("rx", "52"); el.setAttribute("ry", "17");
      el.setAttribute("fill", "none");
      el.setAttribute("stroke", "hsl(" + (i * 30) + " 90% 64%)");
      el.setAttribute("stroke-width", "3");
      el.setAttribute("transform", "rotate(" + (i * 30) + ")");
      spiro.appendChild(el);
    }
    for (var j = 0; j < 24; j++) {
      var c = document.createElementNS(NS, "circle");
      var a = (j / 24) * Math.PI * 2;
      c.setAttribute("cx", (Math.cos(a) * 118).toFixed(1));
      c.setAttribute("cy", (Math.sin(a) * 118).toFixed(1));
      c.setAttribute("r", j % 2 ? "3" : "5");
      c.setAttribute("fill", "hsl(" + (j * 15) + " 90% 66%)");
      spiro.appendChild(c);
    }
  }
})();
