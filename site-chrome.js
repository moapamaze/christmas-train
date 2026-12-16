/* Pulsipher Farms Christmas Train - shared header, status banner and site search.
   Works on current pages (static .pf-header) and archived pages (header injected). */
(function () {
  "use strict";
  var me = document.currentScript;
  var ROOT = me && me.src ? me.src.replace(/[^/]+$/, "") : "";
  function J(p) { return ROOT + p; }
  var NAV = [["index.html", "Home"], ["3d.html", "3D model"], ["locomotive.html", "Locomotive"], ["tender.html", "Tender"],
    ["coaches.html", "Coaches"], ["track.html", "Track"], ["electrical.html", "Electrical"], ["drawings-index.html", "Drawings"], ["findings.html", "Findings"],
    ["status.html", "Status"]];
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function isArchive() { return /\/archive\//.test(location.pathname) || (document.body && document.body.getAttribute("data-superseded") === "true"); }

  function css() {
    if (document.getElementById("pf-chrome-css")) return;
    var l = document.createElement("link"); l.id = "pf-chrome-css"; l.rel = "stylesheet"; l.href = J("site-chrome.css"); document.head.appendChild(l);
  }
  function header() {
    var h = document.querySelector("header.pf-header");
    if (h) return h;
    h = document.createElement("header"); h.className = "pf-header pf-injected";
    var nav = NAV.map(function (n) { return '<a href="' + J(n[0]) + '">' + n[1] + "</a>"; }).join("");
    h.innerHTML = '<div class="in"><a class="pf-brand" href="' + J("index.html") + '">Pulsipher Farms Christmas Train<small>PUBLIC DESIGN RECORD</small></a><nav class="pf-nav" aria-label="Main">' + nav + "</nav></div>";
    document.body.insertBefore(h, document.body.firstChild);
    return h;
  }
  function banner(h) {
    if (document.querySelector(".pf-banner")) return;
    var b = document.createElement("div"); b.className = "pf-banner"; b.setAttribute("role", "note");
    b.innerHTML = "<b>PROPOSED design</b> — not finished, not for building, not reviewed by a professional engineer. Nothing has been built or tested. <a href=\"" + J("status.html") + "\">What is current</a>";
    h.parentNode.insertBefore(b, h.nextSibling);
    if (isArchive()) {
      var a = document.createElement("div"); a.className = "pf-superseded-flag";
      a.innerHTML = "<b>Archived page.</b> This is an old working page kept for the record (moved to the archive on 5 Dec 2026). It is <b>not</b> the current design. See the <a href=\"" + J("index.html") + "\">current site</a> or the <a href=\"" + J("archive.html") + "\">archive index</a>.";
      b.parentNode.insertBefore(a, b.nextSibling);
    }
  }
  // ---- search ----
  var idx = null, docs = null, loading = null;
  function loadScript(src) { return new Promise(function (res, rej) { var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function ensureIndex() {
    if (idx) return Promise.resolve();
    if (loading) return loading;
    loading = Promise.all([window.lunr ? Promise.resolve() : loadScript(J("vendor/lunr.min.js")),
      fetch(J("search-index.json"), { cache: "no-cache" }).then(function (r) { return r.json(); })]).then(function (v) {
      var data = v[1]; docs = {};
      var list = data.docs || data;
      idx = window.lunr(function () {
        this.ref("id"); this.field("title", { boost: 10 }); this.field("keywords", { boost: 4 }); this.field("text");
        var self = this; list.forEach(function (d) { docs[d.id] = d; self.add(d); });
      });
    });
    return loading;
  }
  function query(q) {
    q = (q || "").trim(); if (!q) return [];
    var terms = q.toLowerCase().replace(/[^\w\s.-]/g, " ").split(/\s+/).filter(Boolean);
    var lq = terms.map(function (t) { return "+" + t + "* " + t + "~1"; }).join(" ");
    var res = [];
    try { res = idx.search(lq); } catch (e) { try { res = idx.search(terms.join(" ")); } catch (e2) { res = []; } }
    if (!res.length) { try { res = idx.search(terms.map(function (t) { return t + "*"; }).join(" ")); } catch (e3) { } }
    return res.map(function (r) { return docs[r.ref]; }).filter(Boolean);
  }
  function resultHTML(d) {
    var arch = d.archive ? ' <span class="pf-arch">archive</span>' : "";
    return '<a href="' + J(d.url) + '"><b>' + esc(d.title) + "</b>" + arch + "<span>" + esc(d.snippet || "") + "</span></a>";
  }
  function searchBox(h) {
    var inner = h.querySelector(".in") || h;
    if (inner.querySelector(".pf-search")) return;
    var f = document.createElement("form"); f.className = "pf-search"; f.setAttribute("role", "search"); f.action = J("search.html");
    f.innerHTML = '<input type="search" name="q" placeholder="Search the site" aria-label="Search the site" autocomplete="off"><div class="pf-results" hidden></div>';
    var nav = inner.querySelector(".pf-nav");
    inner.insertBefore(f, nav);
    var input = f.querySelector("input"), box = f.querySelector(".pf-results"), t = null;
    function run() {
      ensureIndex().then(function () {
        var r = query(input.value);
        if (!input.value.trim()) { box.hidden = true; return; }
        box.innerHTML = r.length ? r.slice(0, 8).map(resultHTML).join("") + '<a class="pf-all" href="' + J("search.html") + "?q=" + encodeURIComponent(input.value) + '">All results (' + r.length + ")</a>" : '<div class="pf-none">No matches</div>';
        box.hidden = false;
      }).catch(function () { box.innerHTML = '<div class="pf-none">Search is unavailable right now.</div>'; box.hidden = false; });
    }
    input.addEventListener("focus", function () { ensureIndex(); });
    input.addEventListener("input", function () { clearTimeout(t); t = setTimeout(run, 120); });
    document.addEventListener("click", function (e) { if (!f.contains(e.target)) box.hidden = true; });
  }
  function searchPage() {
    var out = document.getElementById("pf-search-results"); if (!out) return;
    var q = new URLSearchParams(location.search).get("q") || "";
    var inp = document.getElementById("pf-search-q"); if (inp) inp.value = q;
    if (!q) { out.innerHTML = "<p>Type a word above, for example <i>wheel</i>, <i>tender</i> or <i>rail</i>.</p>"; return; }
    ensureIndex().then(function () {
      var r = query(q), cur = r.filter(function (d) { return !d.archive; }), old = r.filter(function (d) { return d.archive; });
      out.innerHTML = "<p>" + r.length + " result(s) for <b>" + esc(q) + "</b>.</p>" +
        (cur.length ? "<h2>Current pages</h2><div class=\"pf-list\">" + cur.map(resultHTML).join("") + "</div>" : "<p>No current page matches.</p>") +
        (old.length ? "<h2>Archive (old, superseded)</h2><div class=\"pf-list\">" + old.slice(0, 60).map(resultHTML).join("") + "</div>" : "");
    });
  }
  window.pfSearch = { ensureIndex: ensureIndex, query: query };
  function init() { css(); var h = header(); banner(h); searchBox(h); searchPage(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
