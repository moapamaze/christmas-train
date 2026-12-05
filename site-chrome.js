/* Pulsipher Farms site chrome: status banner + client-side search. */
(function () {
  "use strict";
  var script = document.currentScript;
  var ROOT = "";
  try {
    var src = script && script.src ? script.src : "";
    ROOT = src.replace(/[^/]+$/, "");
  } catch (e) {
    ROOT = "";
  }

  function join(path) {
    if (!path) return ROOT;
    if (/^https?:/i.test(path) || path.charAt(0) === "/") return path;
    return ROOT + path.replace(/^\.\//, "");
  }

  function loadCSS() {
    if (document.getElementById("pf-chrome-css")) return;
    var link = document.createElement("link");
    link.id = "pf-chrome-css";
    link.rel = "stylesheet";
    link.href = join("site-chrome.css");
    document.head.appendChild(link);
  }

  function isArchivePage() {
    var path = (location.pathname || "").toLowerCase();
    if (path.indexOf("/archive/") !== -1 || path.indexOf("/archive-") !== -1) return true;
    if (document.body && document.body.getAttribute("data-superseded") === "true") return true;
    return false;
  }

  function removeOldBanners() {
    var existing = document.querySelectorAll(".pf-banner");
    for (var j = 0; j < existing.length; j++) {
      existing[j].parentNode.removeChild(existing[j]);
    }
    var nodes = document.querySelectorAll("body > div");
    for (var i = 0; i < nodes.length; i++) {
      var t = nodes[i].textContent || "";
      if (t.indexOf("rev 2026-11-02") !== -1 || (t.indexOf("working record") !== -1 && t.indexOf("status.html") !== -1)) {
        nodes[i].parentNode.removeChild(nodes[i]);
      }
    }
  }

  function revsLine(status) {
    var revs = (status && status.revs) || [];
    var bits = [];
    for (var i = 0; i < revs.length; i++) {
      bits.push(revs[i].name.replace(/ No\. 27/, "").replace(/s C1–C4/, "") + " " + (revs[i].short || revs[i].rev));
    }
    // Keep the wording compact and exact.
    return "Current revs: loco v13AB study · coach v16s (v16r superseded) · tender r20f5";
  }

  function renderBanner(status) {
    var bar = document.createElement("div");
    bar.className = "pf-banner";
    bar.setAttribute("role", "status");
    var stamp = (status && status.stamp) || "PROPOSED — not for fabrication until PE review";
    var asOf = (status && status.as_of_label) || "";
    bar.innerHTML =
      '<span class="pf-stamp">' +
      escapeHtml(stamp) +
      "</span>" +
      '<span class="pf-revs">' +
      escapeHtml(revsLine(status)) +
      (asOf ? " · " + escapeHtml(asOf) : "") +
      '. Nothing has been physically tested. See <a href="' +
      join("status.html") +
      '">current basis</a>.</span>';
    return bar;
  }

  function renderSuperseded() {
    var el = document.createElement("div");
    el.className = "pf-superseded-flag";
    el.innerHTML =
      "This page is <strong>superseded</strong>. It is kept as a historical record and is not the current design. Return to the <a href=\"" +
      join("drawings-index.html") +
      '">current drawing sheets</a> or the <a href="' +
      join("index.html") +
      '">home page</a>.';
    return el;
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function navHref(href) {
    return join(href);
  }

  function enhanceNav() {
    var navs = document.querySelectorAll("header.pf-header nav.pf-nav, .pf-fallback-header nav");
    for (var n = 0; n < navs.length; n++) {
      var nav = navs[n];
      var links = nav.querySelectorAll("a");
      for (var i = 0; i < links.length; i++) {
        var a = links[i];
        var href = a.getAttribute("href") || "";
        var label = (a.textContent || "").trim();
        if (label === "Drawings & 3D" || label === "Drawings" || /drawings\.html$/.test(href)) {
          a.setAttribute("href", navHref("drawings-index.html"));
          a.textContent = "Drawings";
        }
      }
      if (!nav.querySelector('a[data-pf="status"]')) {
        var st = document.createElement("a");
        st.href = navHref("status.html");
        st.setAttribute("data-pf", "status");
        st.textContent = "Status";
        nav.appendChild(st);
      }
      if (!nav.querySelector('a[data-pf="models"]')) {
        var md = document.createElement("a");
        md.href = navHref("3d.html");
        md.setAttribute("data-pf", "models");
        md.textContent = "3D";
        nav.appendChild(md);
      }
    }
  }

  function ensureHeader() {
    if (document.querySelector("header.pf-header, .pf-fallback-header")) return document.querySelector("header.pf-header, .pf-fallback-header");
    var header = document.createElement("header");
    header.className = "pf-fallback-header";
    header.innerHTML =
      '<a class="pf-brand" href="' +
      join("index.html") +
      '"><b>PF</b><span>PULSIPHER FARMS<small>CHRISTMAS TRAIN</small></span></a>' +
      '<nav aria-label="Main navigation">' +
      '<a href="' + join("index.html") + '">Home</a>' +
      '<a href="' + join("drawings-index.html") + '">Drawings</a>' +
      '<a href="' + join("locomotive.html") + '">Locomotive</a>' +
      '<a href="' + join("coaches.html") + '">Coaches</a>' +
      '<a href="' + join("3d.html") + '" data-pf="models">3D</a>' +
      '<a href="' + join("status.html") + '" data-pf="status">Status</a>' +
      '<a href="' + join("engineering-index.html") + '">Engineering</a>' +
      "</nav>";
    var banner = document.querySelector(".pf-banner");
    var after = banner && banner.nextElementSibling && banner.nextElementSibling.classList.contains("pf-superseded-flag")
      ? banner.nextElementSibling
      : banner;
    if (after && after.parentNode) {
      after.parentNode.insertBefore(header, after.nextSibling);
    } else {
      document.body.insertBefore(header, document.body.firstChild);
    }
    return header;
  }

  var lunrIndex = null;
  var lunrDocs = [];
  var lunrReady = false;
  var lunrLoading = false;
  var lunrCallbacks = [];

  function loadScript(url, cb) {
    var s = document.createElement("script");
    s.src = url;
    s.onload = function () { cb(null); };
    s.onerror = function () { cb(new Error("Failed to load " + url)); };
    document.head.appendChild(s);
  }

  function ensureSearchIndex(cb) {
    if (lunrReady) return cb(null);
    lunrCallbacks.push(cb);
    if (lunrLoading) return;
    lunrLoading = true;
    function done(err) {
      lunrReady = !err;
      lunrLoading = false;
      var fns = lunrCallbacks.slice();
      lunrCallbacks = [];
      for (var i = 0; i < fns.length; i++) fns[i](err);
    }
    loadScript(join("vendor/lunr.min.js"), function (err) {
      if (err) return done(err);
      fetch(join("search-index.json"))
        .then(function (r) {
          if (!r.ok) throw new Error("search index missing");
          return r.json();
        })
        .then(function (data) {
          lunrDocs = data.docs || [];
          var byId = {};
          for (var i = 0; i < lunrDocs.length; i++) byId[lunrDocs[i].id] = lunrDocs[i];
          lunrIndex = lunr(function () {
            this.ref("id");
            this.field("title", { boost: 10 });
            this.field("number", { boost: 12 });
            this.field("keywords", { boost: 6 });
            this.field("parts", { boost: 8 });
            this.field("text", { boost: 1 });
            for (var j = 0; j < lunrDocs.length; j++) this.add(lunrDocs[j]);
          });
          lunrIndex._byId = byId;
          done(null);
        })
        .catch(done);
    });
  }

  function runSearch(q) {
    q = (q || "").trim();
    if (!q || !lunrIndex) return [];
    var terms = q
      .split(/\s+/)
      .map(function (t) { return t.replace(/[*:]/g, ""); })
      .filter(Boolean);
    var query = terms
      .map(function (t) {
        return t + " " + t + "*";
      })
      .join(" ");
    var hits;
    try {
      hits = lunrIndex.search(query);
    } catch (e) {
      try {
        hits = lunrIndex.search(q);
      } catch (e2) {
        hits = [];
      }
    }
    var out = [];
    for (var i = 0; i < hits.length && out.length < 20; i++) {
      var doc = lunrIndex._byId[hits[i].ref];
      if (doc) out.push(doc);
    }
    return out;
  }

  function typeLabel(t) {
    if (t === "sheet") return "Sheet";
    if (t === "part") return "Part";
    return "Page";
  }

  function renderResults(box, docs, q) {
    box.innerHTML = "";
    if (!q) {
      box.innerHTML = '<p class="pf-search-hint">Search sheets, parts and pages. Try a sheet number such as L-101 or a part name.</p>';
      box.classList.add("open");
      return;
    }
    if (!docs.length) {
      box.innerHTML = '<p class="pf-search-empty">No matches for “' + escapeHtml(q) + '”.</p>';
      box.classList.add("open");
      return;
    }
    var groups = { sheet: [], part: [], page: [] };
    for (var i = 0; i < docs.length; i++) {
      var t = docs[i].type || "page";
      if (!groups[t]) t = "page";
      groups[t].push(docs[i]);
    }
    var order = ["sheet", "part", "page"];
    var titles = { sheet: "Drawing sheets", part: "Parts", page: "Pages" };
    for (var g = 0; g < order.length; g++) {
      var list = groups[order[g]];
      if (!list.length) continue;
      var h = document.createElement("div");
      h.className = "pf-search-group";
      h.textContent = titles[order[g]];
      box.appendChild(h);
      for (var j = 0; j < list.length; j++) {
        var d = list[j];
        var a = document.createElement("a");
        a.href = join(d.url);
        a.innerHTML =
          '<span class="pf-k pf-k-' +
          escapeHtml(d.type || "page") +
          '">' +
          escapeHtml(typeLabel(d.type)) +
          "</span>" +
          escapeHtml(d.title || d.number || "Untitled") +
          (d.snippet ? "<small>" + escapeHtml(d.snippet) + "</small>" : "");
        box.appendChild(a);
      }
    }
    box.classList.add("open");
  }

  function mountSearch(header) {
    if (document.getElementById("pf-site-search")) return;
    var wrap = document.createElement("div");
    wrap.className = "pf-search-bar";
    wrap.innerHTML =
      '<div class="pf-search-wrap">' +
      '<label class="visually-hidden" for="pf-site-search" style="position:absolute;left:-999px;width:1px;height:1px;overflow:hidden">Search the site</label>' +
      '<input id="pf-site-search" type="search" placeholder="Search sheets, parts, pages…" autocomplete="off" enterkeyhint="search">' +
      '<div class="pf-search-results" id="pf-search-results" role="listbox" hidden></div>' +
      "</div>";
    header.appendChild(wrap);
    var input = wrap.querySelector("#pf-site-search");
    var box = wrap.querySelector("#pf-search-results");
    var timer = null;

    function go() {
      var q = input.value;
      ensureSearchIndex(function (err) {
        if (err) {
          box.innerHTML = '<p class="pf-search-empty">Search index is not available yet.</p>';
          box.classList.add("open");
          box.removeAttribute("hidden");
          return;
        }
        renderResults(box, runSearch(q), q.trim());
        box.removeAttribute("hidden");
      });
    }

    input.addEventListener("focus", function () {
      ensureSearchIndex(function () {});
      if (input.value.trim()) go();
    });
    input.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(go, 120);
    });
    input.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        box.classList.remove("open");
        box.setAttribute("hidden", "");
        input.blur();
      }
      if (ev.key === "Enter") {
        var first = box.querySelector("a");
        if (first) {
          ev.preventDefault();
          location.href = first.href;
        }
      }
      if (ev.key === "ArrowDown") {
        var a = box.querySelector("a");
        if (a) {
          ev.preventDefault();
          a.focus();
        }
      }
    });
    box.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        ev.preventDefault();
        var links = Array.prototype.slice.call(box.querySelectorAll("a"));
        var i = links.indexOf(document.activeElement);
        if (ev.key === "ArrowDown") i = Math.min(links.length - 1, i + 1);
        else i = Math.max(0, i - 1);
        if (links[i]) links[i].focus();
      }
      if (ev.key === "Escape") {
        box.classList.remove("open");
        input.focus();
      }
    });
    document.addEventListener("click", function (ev) {
      if (!wrap.contains(ev.target)) {
        box.classList.remove("open");
        box.setAttribute("hidden", "");
      }
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "/" && ev.target && ev.target.tagName !== "INPUT" && ev.target.tagName !== "TEXTAREA" && !ev.target.isContentEditable) {
        ev.preventDefault();
        input.focus();
      }
    });
  }

  function init(status) {
    loadCSS();
    removeOldBanners();
    var banner = renderBanner(status || {});
    document.body.insertBefore(banner, document.body.firstChild);
    if (isArchivePage()) {
      var flag = renderSuperseded();
      banner.parentNode.insertBefore(flag, banner.nextSibling);
    }
    var header = ensureHeader();
    enhanceNav();
    mountSearch(header);
  }

  function start() {
    loadCSS();
    fetch(join("data/current-status.json"))
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (s) { init(s); })
      .catch(function () { init({}); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
