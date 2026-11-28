/* Rendering and interaction for the site. Content lives in data.js. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) return;

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function byId(id) { return document.getElementById(id); }

  var TYPE_LABEL = { journal: "Journal article", conference: "Conference paper", book: "Book", workshop: "Workshop paper" };
  var TYPE_PLURAL = { journal: "Journal articles", conference: "Conference papers", book: "Books", workshop: "Workshop papers" };
  var themeByKey = {};
  S.themes.forEach(function (t) { themeByKey[t.key] = t; });

  var pubs = S.publications.slice().sort(function (a, b) { return b.year - a.year; });
  var countByType = { journal: 0, conference: 0, book: 0, workshop: 0 };
  var countByTheme = {};
  pubs.forEach(function (p) {
    countByType[p.type] = (countByType[p.type] || 0) + 1;
    (p.themes || []).forEach(function (k) { countByTheme[k] = (countByTheme[k] || 0) + 1; });
  });

  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  /* ---------- navigation ---------- */
  var toggle = $(".nav-toggle");
  var nav = byId("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus();
      }
    });
  }
  var yr = byId("year-now");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- toast ---------- */
  var toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast"; toastEl.setAttribute("role", "status"); toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  /* ---------- publications ---------- */
  function authorsHTML(a) {
    return esc(a).replace(/(Hegazi, M\.(?: O\.)?(?: A\.)?)/g, "<strong>$1</strong>");
  }
  function citation(p) {
    var parts = [];
    if (p.authors) parts.push(p.authors + " (" + p.year + ").");
    parts.push(p.title + (p.authors ? "." : " (" + p.year + ")."));
    var v = [p.venue, p.details].filter(Boolean).join(", ");
    if (v) parts.push(v + ".");
    if (p.doi) parts.push("https://doi.org/" + p.doi);
    return parts.join(" ");
  }
  function pubHTML(p, i, opts) {
    opts = opts || {};
    var h = '<li class="pub">';
    h += '<h3 class="pub-title">' + esc(p.title) + "</h3>";
    if (p.authors) h += '<p class="pub-authors">' + authorsHTML(p.authors) + "</p>";
    var venue = [];
    if (p.venue) venue.push("<em>" + esc(p.venue) + "</em>");
    if (p.details) venue.push(esc(p.details));
    if (opts.showYear) venue.push(String(p.year));
    if (venue.length) h += '<p class="pub-venue">' + venue.join(", ") + "</p>";
    if (opts.compact) {
      if (p.doi) h += '<div class="pub-meta"><a href="https://doi.org/' + esc(p.doi) + '" rel="noopener">DOI ' + esc(p.doi) + "</a></div>";
      return h + "</li>";
    }
    h += '<div class="pub-meta">';
    h += '<span class="tag type">' + TYPE_LABEL[p.type] + "</span>";
    (p.themes || []).forEach(function (k) {
      if (themeByKey[k]) h += '<span class="tag">' + esc(themeByKey[k].label) + "</span>";
    });
    if (p.doi) h += '<a href="https://doi.org/' + esc(p.doi) + '" rel="noopener">DOI ' + esc(p.doi) + "</a>";
    else if (p.url) h += '<a href="' + esc(p.url) + '" rel="noopener">View paper</a>';
    else h += '<a href="https://scholar.google.com/scholar?q=' + encodeURIComponent('"' + p.title + '"') + '" rel="noopener">Find on Google Scholar</a>';
    h += '<button type="button" data-cite="' + i + '">Copy citation</button>';
    h += "</div></li>";
    return h;
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (err) { /* ignore */ }
    document.body.removeChild(ta);
  }

  /* ---------- fuzzy research chart (home) ---------- */
  var X0 = 1990, X1 = 2027, H = 38;
  function fuzzySVG(theme, W) {
    var x = function (y) { return ((y - X0) / (X1 - X0)) * W; };
    var yv = function (m) { return H - 2 - m * (H - 8); };
    var pts = theme.shape.slice();
    if (pts[0][0] > X0) pts.unshift([X0, 0]);
    if (pts[pts.length - 1][0] < X1) pts.push([X1, pts[pts.length - 1][1]]);
    var line = pts.map(function (p, i) { return (i ? "L" : "M") + x(p[0]).toFixed(1) + " " + yv(p[1]).toFixed(1); }).join(" ");
    var area = line + " L" + x(pts[pts.length - 1][0]).toFixed(1) + " " + (H - 2) + " L" + x(pts[0][0]).toFixed(1) + " " + (H - 2) + " Z";

    // publication dots along the baseline, spread when several share a year
    var years = {};
    pubs.forEach(function (p) {
      if ((p.themes || []).indexOf(theme.key) > -1) (years[p.year] = years[p.year] || []).push(p);
    });
    var dots = "";
    Object.keys(years).forEach(function (yk) {
      var list = years[yk], n = list.length;
      list.forEach(function (p, i) {
        var cx = x(+yk + 0.5) + (i - (n - 1) / 2) * 7;
        var delay = (0.2 + ((+yk - X0) / (X1 - X0)) * 1.2).toFixed(2);
        dots += '<circle class="fz-dot" cx="' + cx.toFixed(1) + '" cy="' + (H - 2) + '" r="3.6" style="animation-delay:' + delay + 's"><title>' +
          esc(p.year + " — " + p.title) + "</title></circle>";
      });
    });
    return '<svg class="fz-svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" aria-hidden="true" focusable="false">' +
      '<line class="fz-base" x1="0" y1="' + (H - 2) + '" x2="' + W + '" y2="' + (H - 2) + '"/>' +
      '<g class="fz-shape"><path class="fz-area" d="' + area + '"/><path class="fz-edge" d="' + line + '"/></g>' + dots + "</svg>";
  }
  function axisSVG(W) {
    var t = "", step = W < 480 ? 10 : 5;
    for (var y = X0; y <= 2025; y += step) {
      var px = ((y - X0) / (X1 - X0)) * W;
      t += '<line x1="' + px.toFixed(1) + '" y1="0" x2="' + px.toFixed(1) + '" y2="5" stroke="currentColor"/>' +
        '<text x="' + px.toFixed(1) + '" y="18" text-anchor="' + (y === X0 ? "start" : "middle") + '">' + y + "</text>";
    }
    return '<svg width="' + W + '" height="22" viewBox="0 0 ' + W + ' 22" aria-hidden="true" style="color:var(--line)">' + t + "</svg>";
  }
  function renderFuzzy() {
    var box = byId("fuzzy");
    if (!box) return;
    var rows = $(".fuzzy-rows", box), axis = $(".fuzzy-axis", box);
    function draw(animate) {
      // measure the plot column using a probe row
      rows.innerHTML = S.themes.map(function (t) {
        var n = countByTheme[t.key] || 0;
        return '<li class="fuzzy-row"><a href="publications.html?theme=' + t.key + '" aria-label="' +
          esc(t.label + ": " + plural(n, "publication", "publications") + ". Show them") + '">' +
          '<span class="fz-label">' + esc(t.label) + '</span><span class="fz-plot"></span><span class="fz-count">' + n + "</span></a></li>";
      }).join("");
      var plot = $(".fz-plot", rows);
      var W = Math.max(200, Math.round(plot.getBoundingClientRect().width));
      $all(".fz-plot", rows).forEach(function (el, i) { el.innerHTML = fuzzySVG(S.themes[i], W); });
      axis.innerHTML = '<span class="spacer"></span>' + axisSVG(W) + '<span class="spacer"></span>';
      box.classList.toggle("animate", !!animate);
    }
    var motionOK = !window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    draw(motionOK);
    var lastW = window.innerWidth, timer;
    window.addEventListener("resize", function () {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      clearTimeout(timer);
      timer = setTimeout(function () { draw(false); }, 150);
    });
  }

  /* ---------- home ---------- */
  function renderHome() {
    var ph = byId("portrait");
    if (ph && S.person.photo) {
      ph.innerHTML = '<img class="portrait" src="' + esc(S.person.photo) + '" alt="Prof. Mohamed Osman Ali Hegazi" width="560" height="700">';
    }
    var recent = byId("recent-pubs");
    if (recent) {
      var list = pubs.filter(function (p) { return p.type === "journal"; }).slice(0, 5);
      recent.innerHTML = list.map(function (p, i) { return pubHTML(p, i, { compact: true, showYear: true }); }).join("");
    }
    var ms = byId("milestones");
    if (ms) {
      ms.innerHTML = S.milestones.map(function (m) {
        return '<li><span class="yr">' + esc(m.year) + "</span><p>" + esc(m.text) + "</p></li>";
      }).join("");
    }
    var pc = byId("pub-summary");
    if (pc) {
      pc.textContent = countByType.journal + " journal articles, " + countByType.conference + " conference papers, " +
        countByType.book + " books";
    }
  }

  /* ---------- publications page ---------- */
  function renderPublications() {
    var out = byId("pub-results");
    if (!out) return;
    var params = new URLSearchParams(location.search);
    var state = {
      q: params.get("q") || "",
      type: TYPE_LABEL[params.get("type")] ? params.get("type") : "all",
      theme: themeByKey[params.get("theme")] ? params.get("theme") : "all"
    };

    var q = byId("pub-q"), seg = byId("pub-type"), sel = byId("pub-theme"), count = byId("pub-count");

    seg.innerHTML = [["all", "All", pubs.length]].concat(["journal", "conference", "book", "workshop"].map(function (k) {
      return [k, TYPE_PLURAL[k], countByType[k]];
    })).map(function (b) {
      return '<button type="button" data-type="' + b[0] + '" aria-pressed="false">' + esc(b[1]) + '<span class="n">' + b[2] + "</span></button>";
    }).join("");

    sel.innerHTML = '<option value="all">All research themes</option>' + S.themes.map(function (t) {
      return '<option value="' + t.key + '">' + esc(t.label) + " (" + (countByTheme[t.key] || 0) + ")</option>";
    }).join("");

    q.value = state.q; sel.value = state.theme;

    var current = [];
    function matches(p) {
      if (state.type !== "all" && p.type !== state.type) return false;
      if (state.theme !== "all" && (p.themes || []).indexOf(state.theme) === -1) return false;
      if (state.q) {
        var hay = (p.title + " " + p.authors + " " + p.venue + " " + p.details + " " + p.year).toLowerCase();
        var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
        for (var i = 0; i < terms.length; i++) if (hay.indexOf(terms[i]) === -1) return false;
      }
      return true;
    }
    function syncURL() {
      var p = new URLSearchParams();
      if (state.q) p.set("q", state.q);
      if (state.type !== "all") p.set("type", state.type);
      if (state.theme !== "all") p.set("theme", state.theme);
      var s = p.toString();
      try { history.replaceState(null, "", location.pathname + (s ? "?" + s : "")); } catch (err) { /* sandboxed viewers */ }
    }
    function render() {
      $all("button", seg).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-type") === state.type ? "true" : "false"); });
      current = pubs.filter(matches);
      var filtered = state.q || state.type !== "all" || state.theme !== "all";
      count.innerHTML = "Showing " + current.length + " of " + pubs.length + " publications" +
        (filtered ? ' <button type="button" class="link-btn" data-clear>Clear filters</button>' : "");
      if (!current.length) {
        out.innerHTML = '<div class="empty"><p>No publications match these filters.</p>' +
          '<button type="button" class="btn secondary" data-clear>Clear filters</button></div>';
        return;
      }
      var groups = [], last = null;
      current.forEach(function (p, i) {
        if (p.year !== last) { groups.push({ year: p.year, items: [] }); last = p.year; }
        groups[groups.length - 1].items.push(pubHTML(p, i));
      });
      out.innerHTML = groups.map(function (g) {
        return '<section class="year-group" aria-labelledby="y' + g.year + '"><h2 id="y' + g.year + '">' + g.year +
          '</h2><ol class="pub-list">' + g.items.join("") + "</ol></section>";
      }).join("");
    }

    var qt;
    q.addEventListener("input", function () {
      clearTimeout(qt);
      qt = setTimeout(function () { state.q = q.value.trim(); syncURL(); render(); }, 120);
    });
    seg.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-type]");
      if (!b) return;
      state.type = b.getAttribute("data-type"); syncURL(); render();
    });
    sel.addEventListener("change", function () { state.theme = sel.value; syncURL(); render(); });
    document.addEventListener("click", function (e) {
      if (!e.target.closest("[data-clear]")) return;
      state = { q: "", type: "all", theme: "all" };
      q.value = ""; sel.value = "all"; syncURL(); render(); q.focus();
    });
    out.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cite]");
      if (!b) return;
      var text = citation(current[+b.getAttribute("data-cite")]);
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { toast("Citation copied"); }, function () { fallbackCopy(text); toast("Citation copied"); });
      } else { fallbackCopy(text); toast("Citation copied"); }
    });
    render();
  }

  /* ---------- research page ---------- */
  function renderResearch() {
    var th = byId("themes");
    if (th) {
      th.innerHTML = S.themes.map(function (t) {
        var n = countByTheme[t.key] || 0;
        return '<li><h3><a href="publications.html?theme=' + t.key + '">' + esc(t.label) + '</a><span class="count">' +
          plural(n, "publication", "publications") + "</span></h3><p>" + esc(t.text) + "</p></li>";
      }).join("");
    }
    var it = byId("interests");
    if (it) it.innerHTML = S.interests.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
    var fp = byId("funded");
    if (fp) {
      fp.innerHTML = S.fundedProjects.map(function (p) {
        return "<tr><td>" + esc(p.title) + '</td><td class="nowrap">' + esc(p.number) + '</td><td class="nowrap">' + esc(p.from) +
          '</td><td class="nowrap">' + esc(p.to) + "</td></tr>";
      }).join("");
    }
    var ph = byId("phd");
    if (ph) {
      ph.innerHTML = S.phdSupervision.map(function (s) {
        return "<tr><td>" + esc(s.student) + '<span class="sub">' + esc(s.role) + "</span></td><td>" + esc(s.title) +
          "</td><td>" + esc(s.institution) + '</td><td class="nowrap">' + esc(s.year) + "</td></tr>";
      }).join("");
    }
    var pr = byId("profiles");
    if (pr) {
      pr.innerHTML = S.person.links.filter(function (l) { return l.citations != null; }).map(function (l) {
        return '<tr><td><a href="' + esc(l.url) + '" rel="noopener">' + esc(l.label) + "</a></td><td>" + esc(l.id || "") +
          '</td><td class="num">' + esc(l.citations) + '</td><td class="num">' + esc(l.h) + "</td></tr>";
      }).join("");
    }
    var op = byId("other-profiles");
    if (op) {
      op.innerHTML = S.person.links.filter(function (l) { return l.citations == null; }).map(function (l) {
        return '<li><a href="' + esc(l.url) + '" rel="noopener">' + esc(l.label) + '</a> <span class="muted">' + esc(l.id || "") + "</span></li>";
      }).join("");
    }
    var md = byId("metrics-date");
    if (md) md.textContent = S.person.metricsDate || "";
  }

  /* ---------- teaching page ---------- */
  function renderTeaching() {
    var lc = byId("lectures");
    if (lc) {
      lc.innerHTML = S.lectures.map(function (c) {
        var mats = c.materials && c.materials.length
          ? c.materials.map(function (m) {
              return '<li><a href="' + esc(m.url) + '">' + esc(m.label) + "</a>" + (m.kind ? ' <span class="kind">' + esc(m.kind) + "</span>" : "") + "</li>";
            }).join("")
          : '<li class="pending">Slides and notes for this course will be posted here.</li>';
        var topics = c.topics && c.topics.length
          ? '<ol class="topics">' + c.topics.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ol>" : "";
        return '<li class="course"><div><p class="code">' + esc(c.code || "") + "</p><h3>" + esc(c.title) + '</h3><p class="level">' +
          esc(c.level) + (c.term ? ", " + esc(c.term) : "") + "</p><p>" + esc(c.summary) + "</p>" + topics +
          '</div><div><h4 class="mat-head">Course materials</h4><ul class="materials" aria-label="' + esc(c.title + " materials") + '">' + mats + "</ul>" +
          (c.note ? '<p class="mat-note">' + esc(c.note) + "</p>" : "") + "</div></li>";
      }).join("");
    }
    function rows(list) {
      return list.map(function (c) { return "<tr><td>" + esc(c.course) + "</td><td>" + esc(c.where) + "</td></tr>"; }).join("");
    }
    var pg = byId("courses-pg"); if (pg) pg.innerHTML = rows(S.coursesPG);
    var ug = byId("courses-ug"); if (ug) ug.innerHTML = rows(S.coursesUG);
    var n = byId("course-count");
    if (n) n.textContent = (S.coursesPG.length + S.coursesUG.length);
  }

  /* ---------- experience page ---------- */
  function renderExperience() {
    var ap = byId("appointments");
    if (ap) {
      ap.innerHTML = S.appointments.map(function (a) {
        return '<li><div class="period">' + esc(a.period) + "</div><div><h3>" + esc(a.role) + "</h3><ul>" +
          a.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div></li>";
      }).join("");
    }
    var ld = byId("leadership");
    if (ld) {
      ld.innerHTML = S.leadership.map(function (a) {
        return '<li><div class="period">' + esc(a.period) + "</div><div><h3>" + esc(a.role) + "</h3><p>" + esc(a.where) + "</p></div></li>";
      }).join("");
    }
    var sv = byId("service");
    if (sv) {
      sv.innerHTML = S.service.map(function (g) {
        return '<div><h3>' + esc(g.heading) + '</h3><ul class="list">' + g.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>";
      }).join("");
    }
    var aw = byId("awards");
    if (aw) {
      aw.innerHTML = S.awards.map(function (a) {
        return '<li><div class="period">' + esc(a.year) + "</div><div><h3>" + esc(a.title) + "</h3><p>" + esc(a.where) + "</p></div></li>";
      }).join("");
    }
    var ev = byId("events");
    if (ev) {
      ev.innerHTML = S.events.map(function (e) {
        return "<tr><td>" + esc(e.name) + '</td><td class="nowrap">' + esc(e.date) + "</td><td>" + esc(e.role) + "</td></tr>";
      }).join("");
    }
    var gl = byId("gallery");
    if (gl && S.gallery) {
      gl.innerHTML = S.gallery.map(function (g) {
        return '<figure><a href="' + esc(g.src) + '"><img src="' + esc(g.src) + '" alt="' + esc(g.caption) + '" loading="lazy" decoding="async"></a><figcaption>' +
          esc(g.caption) + "</figcaption></figure>";
      }).join("");
    }
    var sy = byId("systems");
    if (sy) {
      sy.innerHTML = S.systems.map(function (s) {
        return "<tr><td>" + esc(s.name) + '<span class="sub">' + esc(s.what) + '</span></td><td class="nowrap">' + esc(s.when) + "</td><td>" + esc(s.tech) + "</td></tr>";
      }).join("");
    }
  }

  renderFuzzy();
  renderHome();
  renderPublications();
  renderResearch();
  renderTeaching();
  renderExperience();
})();
