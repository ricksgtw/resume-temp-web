/* Project categories (approved 2026-12-30): a project may belong to
   several categories. Retail Operations / HR-Talent Development / PM / AI.
   Loaded after site.js; corrects portfolio filtering for multi-category
   cards and rebuilds generic related-projects by shared categories. */
(function () {
  var CATS = {
    triumph: ["retail", "hr"],
    bose: ["retail", "hr"],
    sss_master_trainer: ["retail", "hr"],
    pgp_retail: ["hr"],
    apac_leadership: ["hr"],
    foundation: ["hr"],
    learn_with_galaxy: ["retail"],
    ems_retail: ["retail", "pm"],
    fossil_q: ["retail", "pm"],
    gcp_learner: ["ai"],
    resume_creation: ["ai"],
    esp32_panel: ["pm", "ai"],
    anan: ["pm", "ai"]
  };
  var ORDER = Object.keys(CATS);

  document.querySelectorAll("[data-filter]").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-filter");
      document.querySelectorAll("#portfolio-grid .card").forEach(function (card) {
        var cats = (card.getAttribute("data-cat") || "").split(/\s+/);
        card.hidden = !(f === "all" || cats.indexOf(f) >= 0);
      });
    });
  });

  function currentId() {
    var h = location.hash || "";
    if (h === "#project/org-retail") return "triumph";
    if (h === "#project/bose-gc") return "bose";
    var m = h.match(/^#project\/([a-z0-9_]+)/);
    if (m) return m[1];
    return window.__PAGE_PROJECT__ || null;
  }

  function cardInfo(id) {
    var btn = document.querySelector('#portfolio-grid [data-open-project="' + id + '"]');
    if (!btn) return null;
    var card = btn.closest(".card");
    var h = card ? card.querySelector("h3") : null;
    var tag = card ? card.querySelector(".tag") : null;
    return { btn: btn, title: h ? h.textContent : id, badge: tag ? tag.textContent : "" };
  }

  function rebuildRelated() {
    var rel = document.getElementById("gen-related");
    var cur = currentId();
    if (!rel || !cur || !CATS[cur]) return;
    var mine = CATS[cur];
    var ranked = ORDER.filter(function (id) { return id !== cur; })
      .map(function (id, i) {
        var shared = CATS[id].filter(function (c) { return mine.indexOf(c) >= 0; }).length;
        return { id: id, shared: shared, i: i };
      })
      .filter(function (x) { return x.shared > 0; })
      .sort(function (a, b) { return b.shared - a.shared || a.i - b.i; })
      .slice(0, 3);
    rel.innerHTML = "";
    ranked.forEach(function (x) {
      var info = cardInfo(x.id);
      if (!info) return;
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = info.title;
      var s = document.createElement("span");
      s.textContent = info.badge;
      b.appendChild(s);
      b.addEventListener("click", function () { info.btn.click(); });
      rel.appendChild(b);
    });
  }

  function later() { setTimeout(rebuildRelated, 0); }
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-open-project],[data-lang]")) later();
  });
  window.addEventListener("hashchange", later);
  rebuildRelated();
})();
