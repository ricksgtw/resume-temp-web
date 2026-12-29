/* Language + font-size persistence (milk fix on bf84a21).
   site.js defines setLang()/setFont() but never stored the choice, so every
   page load / cross-page navigation reset to zh-TW + default size.
   This file loads after site.js, saves clicks, and restores on load.
   It does not modify Kaka's copy or site.js. */
(function () {
  var LANG_KEY = "rick-site-lang";
  var FONT_KEY = "rick-site-font";
  var LANGS = ["en", "zh-TW", "zh-CN"];
  var FONTS = ["s", "m", "l"];

  function read(key, allowed) {
    try {
      var v = window.localStorage.getItem(key);
      return allowed.indexOf(v) !== -1 ? v : null;
    } catch (e) {
      return null;
    }
  }
  function save(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* private mode / storage disabled: page still works for this view */
    }
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-lang");
      if (LANGS.indexOf(lang) !== -1) save(LANG_KEY, lang);
    });
  });
  document.querySelectorAll("[data-font]").forEach(function (b) {
    b.addEventListener("click", function () {
      var size = b.getAttribute("data-font");
      if (FONTS.indexOf(size) !== -1) save(FONT_KEY, size);
    });
  });

  var lang = read(LANG_KEY, LANGS);
  if (lang && lang !== "zh-TW" && typeof setLang === "function") setLang(lang);
  var font = read(FONT_KEY, FONTS);
  if (font && font !== "m" && typeof setFont === "function") setFont(font);
})();
