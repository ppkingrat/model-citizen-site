// Shared chrome for every inner page: top bar, animated page hero, film strip, lightbox, footer, scroll effects.
(function () {
  var pages = [["game.html", "The Game"], ["world.html", "The World"], ["database.html", "Database"], ["guide.html", "How to Play"], ["roadmap.html", "Roadmap"]];
  var here = location.pathname.split("/").pop() || "index.html";
  var IMG = "assets/img/";
  var D = window.MC_DATA;

  // What each page's hero shows: file number, background shot, three floating shots, and a row of figures.
  var HERO = {
    "game.html": { file: "01", name: "The Game", bg: "d_22b_wardens", stack: [["08_BigScreenFar", "Day shift"], ["d_11e_moss_camp", "The valley"], ["s_09_c6_dusk", "After the bell"]], stats: [["1–10", "Players"], ["5", "Shifts"], ["11", "Skills"], ["141", "Items"]] },
    "world.html": { file: "02", name: "The World", bg: "d_11k_high_view", stack: [["e_11_mill", "The High Field"], ["d_11c_bridge", "The Old Bridge"], ["e_04_sidings", "The Sidings"]], stats: [["10", "Places outside"], ["6", "People out there"], ["1", "Wall"]] },
    "database.html": { file: "03", name: "The Database", bg: "s_09_c2_court", stack: [["d_25_fence", "The fence"], ["d_40_skills_eleven", "Aptitudes"], ["d_06_bite", "Strike"]], stats: D ? [[D.skills.length, "Skills"], [D.skills.reduce(function (n, s) { return n + s.perks.length; }, 0), "Perks"], [D.items.length, "Items"], [D.quests.length, "Quests"], [D.acts.length, "Act steps"]] : [] },
    "guide.html": { file: "04", name: "How to Play", bg: "run_r1_a", stack: [["clock_2_stare", "She is staring"], ["d_03_exchange_stall", "The Exchange"], ["d_22_wanted", "Out of bounds"]], stats: [["5", "Shifts"], ["3", "Heat stars"], ["3", "Currencies"]] },
    "roadmap.html": { file: "05", name: "Roadmap", bg: "e_14_wide_east", stack: [["d_22p_camp", "Seven’s camp"], ["s_15_c7_horse", "The riders"], ["d_22s_drone", "The Old Road"]], stats: [["2", "Updates shipped"], ["0.9.4", "Current build"], ["2029", "One world"]] },
    "legal.html": { file: "06", name: "Legal", bg: "s_03_c1_line" },
    "404.html": { file: "404", name: "Not on the map", bg: "s_03_c4_night" }
  };
  var STRIP = ["03_Wide", "d_11k_high_view", "cafe_6_raygun", "e_01_into_the_orchard", "d_22b_wardens", "court_2_citizens", "e_13_mast", "ct_2_beam", "d_23_cave_mouth", "fun_r1_s0_3_seated", "e_16_tunnel_mouth", "s_15_c7_horse", "photo_10_group_big", "d_41_cooking_fire", "e_07_rook", "lo_r1_2_carrying", "d_22r_wreck", "hub_05_facade"];
  var TICK = ["Orderly Civic Solutions", "Smile. Clock in. It is all recorded", "There is nothing further out", "Thank you for your cooperation", "Associates are reminded to smile at the cameras", "The exits are for staff only", "Version 0.9.4"];

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (html != null) { e.innerHTML = html; } return e; }

  // ---- top bar and progress line
  var top = document.getElementById("top");
  if (top) {
    top.className = "top";
    top.innerHTML = '<div class="wrap"><a class="brand" href="index.html"><i></i>Model Citizen</a><button class="burger" aria-label="Menu">Menu</button><nav class="nav">' +
      pages.map(function (p) { return '<a href="' + p[0] + '"' + (p[0] === here ? ' class="on"' : "") + ">" + p[1] + "</a>"; }).join("") + "</nav></div>";
    top.querySelector(".burger").addEventListener("click", function () { top.querySelector(".nav").classList.toggle("open"); });
  }
  var bar = el("div"); bar.id = "progress"; document.body.appendChild(bar);

  // ---- page hero
  var head = document.querySelector(".pagehead"), cfg = HERO[here];
  var bg = null;
  if (head && cfg) {
    var wrap = head.querySelector(".wrap");
    var h1 = wrap.querySelector("h1");
    if (h1) { h1.innerHTML = h1.innerHTML.split(/<br\s*\/?>/i).map(function (l) { return '<span class="ln"><i>' + l + "</i></span>"; }).join(""); }
    var text = el("div", "ph-text"); while (wrap.firstChild) { text.appendChild(wrap.firstChild); }
    if (cfg.stats && cfg.stats.length) {
      text.appendChild(el("div", "ph-stats", cfg.stats.map(function (s) { return "<div><b" + (/^\d+$/.test(String(s[0])) ? ' data-count="' + s[0] + '">0' : ">" + s[0]) + "</b><span>" + s[1] + "</span></div>"; }).join("")));
    }
    var clock = '<span class="rec"><i></i><span id="phclock">REC 00:00:00</span></span>';
    wrap.appendChild(el("div", "ph-meta", "<span><b>OCS</b> // File " + cfg.file + '</span><span class="opt">' + cfg.name + '</span><span class="opt">Clearance: citizen</span>' + clock));
    var cols = el("div", "ph-cols" + (cfg.stack ? "" : " solo")); cols.appendChild(text);
    if (cfg.stack) {
      cols.appendChild(el("div", "ph-stack", cfg.stack.map(function (s) { return '<figure><img src="' + IMG + s[0] + '.jpg" alt="' + s[1] + '" data-zoom><figcaption>' + s[1] + "</figcaption></figure>"; }).join("")));
    }
    wrap.appendChild(cols);
    bg = el("div", "ph-bg"); bg.style.backgroundImage = 'url("' + IMG + cfg.bg + '.jpg")';
    head.insertBefore(el("div", "ph-shade"), head.firstChild); head.insertBefore(bg, head.firstChild);
    var line = TICK.map(function (t) { return "<span>" + t + "</span>"; }).join("");
    head.appendChild(el("div", "ticker", "<div>" + line + line + line + line + "</div>"));
    var pc = document.getElementById("phclock");
    var tickClock = function () { var d = new Date(); pc.textContent = "REC " + [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (n) { return (n < 10 ? "0" : "") + n; }).join(":"); };
    tickClock(); setInterval(tickClock, 1000);
  }

  // ---- film strip above the footer
  var foot = document.getElementById("foot");
  if (foot && here !== "legal.html" && here !== "404.html") {
    var imgs = STRIP.map(function (n) { return '<img src="' + IMG + n + '.jpg" alt="In-game screenshot" loading="lazy" data-zoom>'; }).join("");
    var strip = el("div", "strip", '<div class="wrap"><div><span class="kicker">Camera roll</span><h2>Straight from the game</h2></div><span class="tag line">Unedited screenshots &middot; v0.9.4</span></div><div class="strip-track">' + imgs + imgs + "</div>");
    foot.parentNode.insertBefore(strip, foot);
  }

  // ---- footer
  if (foot) {
    foot.innerHTML = '<div class="wrap"><div class="grid g4">' +
      '<div><h3>Model Citizen</h3><p>A multiplayer double-life game. Be the perfect citizen by day. Be something else after the bell.</p><p style="font-family:var(--mono);font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#ff5a4a">She is always watching.</p></div>' +
      '<div><h3>The site</h3>' + pages.map(function (p) { return '<a href="' + p[0] + '">' + p[1] + "</a>"; }).join("") + "</div>" +
      '<div><h3>Database</h3><a href="database.html#skills">Skills</a><a href="database.html#items">Items</a><a href="database.html#quests">Quests</a><a href="database.html#acts">The Acts</a><a href="database.html#heists">Heists</a><a href="database.html#people">People</a></div>' +
      '<div><h3>Legal</h3><a href="legal.html#terms">Terms of use</a><a href="legal.html#privacy">Privacy</a><a href="legal.html#roadmap">Roadmap disclaimer</a><a href="legal.html#credits">Credits and licences</a><a href="legal.html#content">Content notice</a></div>' +
      "</div><div class=\"fine\">" +
      "<p>&copy; " + new Date().getFullYear() + " MODEL CITIZEN. All rights reserved. MODEL CITIZEN, its characters, artwork, writing, audio and logo are the property of its creators and may not be reproduced without permission.</p>" +
      "<p>MODEL CITIZEN is in active development. Everything shown here is work in progress. Features, dates, numbers and content on this site, including the roadmap, describe current plans only, are not promises or guarantees, and may change or be cancelled without notice. Do not make a purchase decision based on planned features.</p>" +
      "<p>MODEL CITIZEN is a work of fiction and satire. Orderly Civic Solutions, the Ministry and every person in it are invented. Any resemblance to real organisations or people, living or dead, is coincidental. Character voices are synthesised.</p>" +
      "<p>This site uses no cookies, no trackers and no analytics. Steam and the Steam logo are trademarks of Valve Corporation. All other trademarks belong to their owners; this project is not affiliated with or endorsed by them.</p>" +
      "</div></div>";
  }

  // ---- lightbox: any screenshot opens full size
  var box = el("div", "", "<img alt=\"\"><span></span>"); box.id = "lightbox"; document.body.appendChild(box);
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (box.classList.contains("on")) { box.classList.remove("on"); return; }
    if (t.tagName === "IMG" && (t.classList.contains("shot") || t.hasAttribute("data-zoom"))) {
      box.firstChild.src = t.currentSrc || t.src; box.lastChild.textContent = t.alt || ""; box.classList.add("on");
    }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { box.classList.remove("on"); } });

  // ---- reveal on scroll, count up, scroll progress, hero parallax
  function countUp(b) {
    var to = +b.getAttribute("data-count"), t0 = performance.now();
    (function step(t) { var k = Math.min(1, (t - t0) / 1400); b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) { requestAnimationFrame(step); } })(t0);
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) { return; }
      if (e.target.hasAttribute("data-count")) { countUp(e.target); } else { e.target.classList.add("in"); }
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  window.MC_watch = function (root) {
    (root || document).querySelectorAll(".reveal:not(.in), [data-count]").forEach(function (n, i) { if (n.classList.contains("reveal")) { n.style.transitionDelay = (i % 4) * 80 + "ms"; } io.observe(n); });
  };
  window.MC_watch();
  var ticking = false;
  function onScroll() {
    if (ticking) { return; } ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
      if (bg && y < innerHeight) { bg.style.setProperty("--py", (y * 0.22).toFixed(1) + "px"); }
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
})();
