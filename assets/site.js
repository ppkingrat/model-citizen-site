// Shared chrome for every inner page: top bar, animated page hero, film strip, lightbox, footer, scroll effects.
(function () {
  var pages = [["game.html", "The Game"], ["world.html", "The World"], ["database.html", "Database"], ["guide.html", "How to Play"], ["roadmap.html", "Roadmap"]];
  var here = location.pathname.split("/").pop() || "index.html";
  var IMG = "assets/img/";
  var D = window.MC_DATA;

  // What each page's hero shows: file number, background shot, three floating shots, and a row of figures.
  var HERO = {
    "game.html": { file: "01", name: "The Game", bg: "d_22b_wardens", stats: [["1–10", "Players"], ["5", "Shifts"], ["11", "Skills"], ["141", "Items"]] },
    "world.html": { file: "02", name: "The World", bg: "d_11k_high_view", stats: [["10", "Places outside"], ["6", "People out there"], ["1", "Wall"]] },
    "database.html": { file: "03", name: "The Database", bg: "s_09_c2_court", stats: D ? [[D.skills.length, "Skills"], [D.skills.reduce(function (n, s) { return n + s.perks.length; }, 0), "Perks"], [D.items.length, "Items"], [D.quests.length, "Quests"], [D.acts.length, "Act steps"]] : [] },
    "guide.html": { file: "04", name: "How to Play", bg: "run_r1_a", stats: [["5", "Shifts"], ["3", "Heat stars"], ["3", "Currencies"]] },
    "roadmap.html": { file: "05", name: "Roadmap", bg: "e_14_wide_east", stats: [["2", "Updates shipped"], ["0.9.4", "Current build"], ["2029", "One world"]] },
    "legal.html": { file: "06", name: "Legal", bg: "s_03_c1_line" },
    "404.html": { file: "404", name: "Not on the map", bg: "s_03_c4_night" }
  };
  var STRIP = ["03_Wide", "d_11k_high_view", "cafe_6_raygun", "e_01_into_the_orchard", "d_22b_wardens", "court_2_citizens", "e_13_mast", "ct_2_beam", "d_23_cave_mouth", "fun_r1_s0_3_seated", "e_16_tunnel_mouth", "s_15_c7_horse", "photo_10_group_big", "d_41_cooking_fire", "e_07_rook", "lo_r1_2_carrying", "d_22r_wreck", "hub_05_facade"];
  var TICK = ["Orderly Civic Solutions", "Smile. Clock in. It is all recorded", "There is nothing further out", "Thank you for your cooperation", "Associates are reminded to smile at the cameras", "The exits are for staff only", "Version 0.9.4"];

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (html != null) { e.innerHTML = html; } return e; }


  // ---- the parade: citizens walking their approved pets along the bottom of the hero
  function citizen(c) {
    var k = 'stroke="#16151a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
    var hat = c.hat === "cone" ? '<path d="M18 16 L30 -12 L42 16 Z" fill="' + c.hc + '" ' + k + "/>" :
      c.hat === "cap" ? '<path d="M20 16 V8 Q30 0 40 8 V16 Z" fill="' + c.hc + '" ' + k + '/><rect x="38" y="12" width="12" height="4" rx="2" fill="' + c.hc + '" ' + k + "/>" :
      '<rect x="21" y="-8" width="18" height="22" rx="2" fill="' + c.hc + '" ' + k + '/><rect x="14" y="12" width="32" height="6" rx="3" fill="' + c.hc + '" ' + k + "/>";
    return '<g class="bob">' +
      '<rect class="aa" x="10" y="46" width="9" height="28" rx="4" fill="' + c.shirt + '" ' + k + "/>" +
      '<rect class="la" x="19" y="76" width="10" height="32" rx="3" fill="' + c.legs + '" ' + k + "/>" +
      '<rect class="lb" x="31" y="76" width="10" height="32" rx="3" fill="' + c.legs + '" ' + k + "/>" +
      '<rect x="14" y="42" width="32" height="38" rx="5" fill="' + c.shirt + '" ' + k + "/>" +
      '<rect x="21" y="14" width="18" height="30" rx="6" fill="' + c.skin + '" ' + k + "/>" +
      '<circle cx="33" cy="26" r="1.8" fill="#16151a"/><circle cx="38" cy="26" r="1.8" fill="#16151a"/><path d="M31 33 Q35.5 37 39 32.5" fill="none" stroke="#16151a" stroke-width="2" stroke-linecap="round"/>' +
      hat +
      '<rect x="41" y="46" width="9" height="24" rx="4" fill="' + c.shirt + '" ' + k + ' transform="rotate(-38 45 48)"/>' +
      "</g>";
  }
  function pet(kind, x) {
    var k = 'stroke="#16151a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
    var hat = function (hx, hy) { return '<rect x="' + (hx + 3) + '" y="' + (hy - 11) + '" width="9" height="11" rx="1" fill="#16151a" ' + k + '/><rect x="' + hx + '" y="' + (hy - 2) + '" width="15" height="3.5" rx="1.5" fill="#16151a" ' + k + '/><rect x="' + (hx + 3) + '" y="' + (hy - 5) + '" width="9" height="2.5" fill="#c8362a"/>'; };
    var g = '<g transform="translate(' + x + ' 0)"><g class="pet">';
    if (kind === "duck") {
      g += '<g class="duck"><rect class="pa" x="14" y="98" width="5" height="9" rx="2" fill="#ef8a17" ' + k + '/><rect class="pb" x="23" y="98" width="5" height="9" rx="2" fill="#ef8a17" ' + k + "/>" +
        '<rect x="6" y="78" width="30" height="22" rx="9" fill="#ffd21f" ' + k + '/><rect x="24" y="62" width="17" height="19" rx="6" fill="#ffd21f" ' + k + "/>" +
        '<rect x="39" y="70" width="10" height="6" rx="2.5" fill="#ef8a17" ' + k + '/><circle cx="35" cy="69" r="1.7" fill="#16151a"/>' + hat(25, 62) + "</g>";
    } else {
      var body = kind === "cat" ? "#7d8088" : "#a9682f", dark = kind === "cat" ? "#5b5e66" : "#6f4119";
      g += '<rect class="pa" x="8" y="94" width="6" height="13" rx="2" fill="' + dark + '" ' + k + '/><rect class="pb" x="15" y="94" width="6" height="13" rx="2" fill="' + body + '" ' + k + "/>" +
        '<rect class="pb" x="31" y="94" width="6" height="13" rx="2" fill="' + dark + '" ' + k + '/><rect class="pa" x="38" y="94" width="6" height="13" rx="2" fill="' + body + '" ' + k + "/>" +
        (kind === "cat" ? '<rect class="tail" x="5" y="60" width="5" height="24" rx="2.5" fill="' + body + '" ' + k + "/>" : '<rect class="tail" x="3" y="70" width="6" height="14" rx="3" fill="' + body + '" ' + k + "/>") +
        '<rect x="6" y="80" width="40" height="17" rx="4" fill="' + body + '" ' + k + '/><rect x="36" y="64" width="20" height="19" rx="4" fill="' + body + '" ' + k + "/>" +
        (kind === "cat" ? '<path d="M38 66 L40 57 L45 65 Z M49 65 L53 57 L55 66 Z" fill="' + dark + '" ' + k + '/><circle cx="50" cy="72" r="2.2" fill="#d6e14a" stroke="#16151a" stroke-width="1.2"/>' :
          '<rect x="52" y="72" width="10" height="9" rx="3" fill="#e2bd8a" ' + k + '/><rect x="36" y="63" width="6" height="12" rx="2.5" fill="' + dark + '" ' + k + '/><circle cx="50" cy="71" r="1.9" fill="#16151a"/><circle cx="61" cy="74" r="1.6" fill="#16151a"/>') +
        '<rect x="34" y="80" width="5" height="16" rx="2" fill="#c8362a" stroke="#16151a" stroke-width="2"/>' + (kind === "cat" ? "" : hat(39, 64));
    }
    return g + "</g></g>";
  }
  function parade(host, before) {
    var cast = [
      { shirt: "#ffd21f", legs: "#2743a6", skin: "#c98a5a", hat: "top", hc: "#c8362a", pets: ["dog"], d: 44, w: -4 },
      { shirt: "#2f8a57", legs: "#3a2a22", skin: "#7a4a2a", hat: "cone", hc: "#c8362a", pets: ["duck"], d: 58, w: -30 },
      { shirt: "#7a3fb0", legs: "#22222a", skin: "#e8b48a", hat: "top", hc: "#16151a", pets: [], d: 36, w: -15 },
      { shirt: "#e3e0d6", legs: "#e3e0d6", skin: "#f0ede4", hat: "cap", hc: "#e3e0d6", pets: [], d: 31, w: -22, rtl: 1 },
      { shirt: "#2f9a98", legs: "#5a3a22", skin: "#e8b48a", hat: "cone", hc: "#ffd21f", pets: ["cat"], d: 50, w: -41 },
      { shirt: "#c8362a", legs: "#2743a6", skin: "#c98a5a", hat: "top", hc: "#2743a6", pets: ["dog", "duck"], d: 66, w: -52, rtl: 1 },
      { shirt: "#ef8a17", legs: "#22222a", skin: "#7a4a2a", hat: "cap", hc: "#2f8a57", pets: [], d: 40, w: -33 }
    ];
    var html = cast.map(function (c) {
      var wdt = 64 + c.pets.length * 72, lead = "";
      var pets = c.pets.map(function (p, i) { var x = 74 + i * 66; lead += '<path d="M57 70 Q' + (x + 8) + " 92 " + (x + (p === "duck" ? 30 : 36)) + ' 84" fill="none" stroke="#16151a" stroke-width="2.2" stroke-linecap="round"/>'; return pet(p, x); }).join("");
      return '<div class="walker' + (c.rtl ? " rtl" : "") + '" style="--d:' + c.d + "s;--w:" + c.w + 's"><svg width="' + Math.round((wdt + 20) * 1.45) + '" height="180" viewBox="0 -14 ' + (wdt + 20) + ' 124" aria-hidden="true">' + lead + pets + citizen(c) + "</svg></div>";
    }).join("");
    var p = el("div", "parade", html); p.setAttribute("aria-hidden", "true");
    host.insertBefore(p, before);
  }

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
    if (here !== "legal.html") { parade(head, head.lastChild); }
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
