// Shared chrome for every inner page: top bar, animated page hero, film strip, lightbox, footer, scroll effects.
(function () {
  var pages = [["game.html", "The Game"], ["world.html", "The World"], ["database.html", "Database"], ["guide.html", "How to Play"], ["roadmap.html", "Roadmap"]];
  var here = location.pathname.split("/").pop() || "index.html";
  var IMG = "assets/img/";
  var D = window.MC_DATA;

  // What each page's hero shows: file number, background shot, three floating shots, and a row of figures.
  var HERO = {
    "game.html": { file: "01", name: "The Game", bg: "d_22b_wardens", stats: [["1–9", "Players"], ["5", "Shifts"], ["11", "Skills"], ["141", "Items"]] },
    "world.html": { file: "02", name: "The World", bg: "d_11k_high_view", stats: [["10", "Places outside"], ["6", "People out there"], ["1", "Wall"]] },
    "database.html": { file: "03", name: "The Database", bg: "s_09_c2_court", stats: D ? [[D.skills.length, "Skills"], [D.skills.reduce(function (n, s) { return n + s.perks.length; }, 0), "Perks"], [D.items.length, "Items"], [D.quests.length, "Quests"], [D.acts.length, "Act steps"]] : [] },
    "guide.html": { file: "04", name: "How to Play", bg: "run_r1_a", stats: [["5", "Shifts"], ["3", "Heat stars"], ["3", "Currencies"]] },
    "roadmap.html": { file: "05", name: "Roadmap", bg: "e_14_wide_east", stats: [["5", "Updates shipped"], ["0.9.9", "Current build"], ["2029", "One world"]] },
    "legal.html": { file: "06", name: "Legal", bg: "s_03_c1_line" },
    "404.html": { file: "404", name: "Not on the map", bg: "s_03_c4_night" }
  };
  var STRIP = ["f_02_pyre", "f_03_town", "f_05_steps", "f_01_ash1", "03_Wide", "d_11k_high_view", "cafe_6_raygun", "e_01_into_the_orchard", "d_22b_wardens", "court_2_citizens", "e_13_mast", "ct_2_beam", "d_23_cave_mouth", "fun_r1_s0_3_seated", "e_16_tunnel_mouth", "s_15_c7_horse", "photo_10_group_big", "d_41_cooking_fire", "e_07_rook", "lo_r1_2_carrying", "d_22r_wreck", "hub_05_facade"];
  var TICK = ["Orderly Civic Solutions", "Smile. Clock in. It is all recorded", "There is nothing further out", "Thank you for your cooperation", "Associates are reminded to smile at the cameras", "The exits are for staff only", "Version 0.9.8"];

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (html != null) { e.innerHTML = html; } return e; }


  // ---- the parade: citizens, approved pets, the crew in white and her hounds along the bottom of the hero
  var K = 'stroke="#16151a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var INK = "#16151a";
  function hatSvg(type, col) {
    if (type === "top") { return '<rect x="24" y="-18" width="22" height="30" rx="2" fill="' + col + '" ' + K + '/><rect x="25.5" y="3" width="19" height="5" fill="#16151a" opacity=".8"/><rect x="15" y="9" width="40" height="7" rx="3.5" fill="' + col + '" ' + K + "/>"; }
    if (type === "cone") { return '<path d="M22 15 L35 -20 L48 15 Z" fill="' + col + '" ' + K + '/><path d="M27 3 L43 3" stroke="#fff" stroke-width="3" opacity=".7"/><circle cx="35" cy="-20" r="4.5" fill="#fff" ' + K + "/>"; }
    if (type === "beanie") { return '<path d="M22 19 V11 Q35 -7 48 11 V19 Z" fill="' + col + '" ' + K + '/><circle cx="35" cy="-3" r="5.5" fill="' + col + '" ' + K + "/>"; }
    if (type === "beret") { return '<ellipse cx="32" cy="11" rx="18" ry="8" fill="' + col + '" ' + K + '/><rect x="33" y="-1" width="3" height="6" rx="1" fill="#16151a"/>'; }
    return '<path d="M23 21 V15 Q35 3 47 15 V21 Q35 13 23 21 Z" fill="#16151a" ' + K + "/>";
  }
  function faceSvg(c) {
    var eyes = c.glasses ?
      '<circle cx="30.5" cy="26" r="5" fill="#fff" stroke="#16151a" stroke-width="2.2"/><circle cx="41.5" cy="26" r="5" fill="#fff" stroke="#16151a" stroke-width="2.2"/><path d="M35.5 26 H36.5" stroke="#16151a" stroke-width="2.2"/>' :
      '<circle cx="30.5" cy="26" r="3.8" fill="#fff" stroke="#16151a" stroke-width="1.6"/><circle cx="41.5" cy="26" r="3.8" fill="#fff" stroke="#16151a" stroke-width="1.6"/>';
    return '<rect x="23" y="12" width="24" height="33" rx="9" fill="' + c.skin + '" ' + K + "/>" + eyes +
      '<circle cx="31.5" cy="26.3" r="1.7" fill="#16151a"/><circle cx="42.5" cy="26.3" r="1.7" fill="#16151a"/>' +
      '<rect x="27" y="33" width="16" height="8.5" rx="3" fill="#fff" stroke="#16151a" stroke-width="2"/><path d="M31 33 v8.5 M35 33 v8.5 M39 33 v8.5 M27 37.2 h16" stroke="#16151a" stroke-width="1.1"/>' +
      (c.tash ? '<path d="M26 32 Q30.5 27 35 31 Q39.5 27 44 32 Q39.5 34.5 35 32 Q30.5 34.5 26 32 Z" fill="#16151a"/>' : "");
  }
  function arm(cls, x, c, extra) {
    return '<g class="' + cls + '"' + (extra || "") + '><rect x="' + x + '" y="50" width="11" height="32" rx="5.5" fill="' + c.shirt + '" ' + K + '/><circle cx="' + (x + 5.5) + '" cy="84" r="5.5" fill="' + c.skin + '" ' + K + "/></g>";
  }
  function citizen(c, lead) {
    var white = c.crew, skin = white ? "#f4f2ea" : c.skin;
    var cc = { shirt: c.shirt, skin: skin };
    var legs = c.dress ?
      '<g class="la short"><rect x="25" y="104" width="8" height="12" fill="' + skin + '" ' + K + '/><rect x="23" y="113" width="13" height="7" rx="3" fill="#16151a" ' + K + '/></g><g class="lb short"><rect x="37" y="104" width="8" height="12" fill="' + skin + '" ' + K + '/><rect x="35" y="113" width="13" height="7" rx="3" fill="#16151a" ' + K + "/></g>" :
      '<g class="la"><rect x="22" y="84" width="12" height="32" rx="3" fill="' + c.legs + '" ' + K + '/><rect x="21" y="113" width="16" height="7" rx="3" fill="' + (white ? "#dcd9cf" : INK) + '" ' + K + '/></g><g class="lb"><rect x="36" y="84" width="12" height="32" rx="3" fill="' + c.legs + '" ' + K + '/><rect x="35" y="113" width="16" height="7" rx="3" fill="' + (white ? "#dcd9cf" : INK) + '" ' + K + "/></g>";
    var torso = '<path d="M14 53 Q14 46 21 46 H49 Q56 46 56 53 L51 88 H19 Z" fill="' + c.shirt + '" ' + K + "/>" +
      (c.dress ? '<path d="M19 84 L10 108 H60 L51 84 Z" fill="' + c.shirt + '" ' + K + "/>" : "") +
      (white ? '<path d="M35 47 V86" stroke="#cfccc2" stroke-width="2"/>' : '<rect x="18.5" y="81" width="33" height="6" rx="1" fill="' + (c.belt || INK) + '" stroke="#16151a" stroke-width="2"/>') +
      (c.tie ? '<path d="M35 47 l-3.5 5 3.5 24 3.5 -24 z" fill="' + c.tie + '" stroke="#16151a" stroke-width="1.6" stroke-linejoin="round"/>' : white ? "" : '<circle cx="35" cy="56" r="1.9" fill="#fff"/><circle cx="35" cy="64" r="1.9" fill="#fff"/><circle cx="35" cy="72" r="1.9" fill="#fff"/>') +
      (c.collar ? '<path d="M24 46 H46 L42 54 H28 Z" fill="' + c.collar + '" ' + K + "/>" : "");
    var head = white ? '<circle cx="35" cy="28" r="16" fill="#f4f2ea" ' + K + '/><path d="M24 30 Q35 36 46 30" fill="none" stroke="#cfccc2" stroke-width="2"/>' : faceSvg(c) + hatSvg(c.hat, c.hc);
    return '<ellipse cx="35" cy="121" rx="25" ry="5" fill="rgba(0,0,0,.4)"/><g class="bob">' + arm("aa", 9, cc) + legs + torso + head +
      (lead ? arm("", 50, cc, ' transform="rotate(-35 55 54)"') : arm("ab", 50, cc)) + "</g>";
  }
  function pet(kind, x) {
    var hat = function (hx, hy) { return '<rect x="' + (hx + 3) + '" y="' + (hy - 13) + '" width="10" height="13" rx="1" fill="#16151a" ' + K + '/><rect x="' + (hx - 1) + '" y="' + (hy - 2) + '" width="18" height="4" rx="2" fill="#16151a" ' + K + '/><rect x="' + (hx + 3) + '" y="' + (hy - 6) + '" width="10" height="3" fill="#c8362a"/>'; };
    var g = '<ellipse cx="' + (x + 26) + '" cy="121" rx="24" ry="4" fill="rgba(0,0,0,.4)"/><g transform="translate(' + x + ' 13)"><g class="pet">';
    if (kind === "duck") {
      g += '<g class="duck"><rect class="pa" x="14" y="98" width="6" height="9" rx="2" fill="#ef8a17" ' + K + '/><rect class="pb" x="24" y="98" width="6" height="9" rx="2" fill="#ef8a17" ' + K + "/>" +
        '<path d="M4 84 L10 78 H34 Q38 78 38 84 V94 Q38 100 32 100 H14 Q6 100 4 84 Z" fill="#ffd21f" ' + K + '/><path d="M12 86 H26 V93 H14 Z" fill="#f0bd0c" stroke="#16151a" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<rect x="24" y="60" width="19" height="21" rx="6" fill="#ffd21f" ' + K + '/><rect x="41" y="69" width="12" height="7" rx="3" fill="#ef8a17" ' + K + '/><circle cx="36" cy="68" r="2" fill="#16151a"/>' + hat(25, 61) + "</g>";
    } else {
      var body = kind === "cat" ? "#7d8088" : "#a9682f", dark = kind === "cat" ? "#5b5e66" : "#6f4119";
      g += '<rect class="pa" x="8" y="94" width="6" height="13" rx="2" fill="' + dark + '" ' + K + '/><rect class="pb" x="15" y="94" width="6" height="13" rx="2" fill="' + body + '" ' + K + "/>" +
        '<rect class="pb" x="31" y="94" width="6" height="13" rx="2" fill="' + dark + '" ' + K + '/><rect class="pa" x="38" y="94" width="6" height="13" rx="2" fill="' + body + '" ' + K + "/>" +
        (kind === "cat" ? '<rect class="tail" x="5" y="58" width="5" height="26" rx="2.5" fill="' + body + '" ' + K + "/>" : '<rect class="tail" x="3" y="70" width="6" height="14" rx="3" fill="' + body + '" ' + K + "/>") +
        '<rect x="6" y="80" width="40" height="17" rx="4" fill="' + body + '" ' + K + '/><rect x="36" y="63" width="21" height="20" rx="4" fill="' + body + '" ' + K + "/>" +
        (kind === "cat" ? '<path d="M38 65 L40 55 L46 64 Z M49 64 L54 55 L56 65 Z" fill="' + dark + '" ' + K + '/><circle cx="50" cy="72" r="2.6" fill="#d6e14a" stroke="#16151a" stroke-width="1.3"/>' :
          '<rect x="53" y="72" width="10" height="9" rx="3" fill="#e2bd8a" ' + K + '/><rect x="36" y="62" width="6" height="13" rx="2.5" fill="' + dark + '" ' + K + '/><circle cx="50" cy="70" r="2" fill="#16151a"/><circle cx="62" cy="74" r="1.7" fill="#16151a"/>') +
        '<rect x="34" y="80" width="5" height="16" rx="2" fill="#c8362a" stroke="#16151a" stroke-width="2"/>' + hat(39, 63);
    }
    return g + "</g></g>";
  }
  function hound() {
    var leg = function (cls, x) { return '<rect class="' + cls + '" x="' + x + '" y="72" width="7" height="48" rx="2" fill="#232b36" ' + K + "/>"; };
    return '<ellipse cx="62" cy="121" rx="52" ry="5" fill="rgba(0,0,0,.45)"/><g class="hbob">' + leg("ha", 28) + leg("hb", 80) +
      '<path d="M40 40 L34 14" stroke="#16151a" stroke-width="3" stroke-linecap="round"/><circle class="eye" cx="34" cy="13" r="3.5" fill="#ff3b2f"/>' +
      '<rect x="18" y="38" width="76" height="38" rx="3" fill="#2f3947" ' + K + '/><path d="M44 38 L52 76 M18 52 H94" stroke="#16151a" stroke-width="1.6" opacity=".7"/>' +
      '<rect x="86" y="28" width="32" height="26" rx="3" fill="#3a4656" ' + K + '/><rect x="94" y="35" width="20" height="11" rx="2" fill="#16151a"/><circle class="eye" cx="107" cy="40.5" r="4" fill="#ff3b2f"/>' +
      leg("hb", 38) + leg("ha", 70) + "</g>";
  }
  function parade(host, before) {
    var Y = "#ffd21f", B = "#2743a6", R = "#c8362a", G = "#2f8a57", P = "#7a3fb0", T = "#2f9a98", O = "#ef8a17";
    var cast = [
      { shirt: "#e0b400", collar: R, legs: B, skin: "#f0c8a0", hat: "beanie", hc: Y, pets: ["duck"], d: 50, w: -6 },
      { shirt: Y, legs: B, skin: "#c98a5a", hat: "top", hc: R, tash: 1, pets: ["dog"], d: 44, w: -30 },
      { crew: 1, shirt: "#f4f2ea", legs: "#f4f2ea", pets: [], d: 30, w: -3, rtl: 1 },
      { crew: 1, shirt: "#f4f2ea", legs: "#f4f2ea", pets: [], d: 30, w: -5.6, rtl: 1 },
      { shirt: B, dress: 1, skin: "#7a4a2a", hat: "cone", hc: P, pets: ["cat"], d: 56, w: -44 },
      { hound: 1, d: 64, w: -20, rtl: 1 },
      { shirt: P, legs: "#22222a", skin: "#e8b48a", hat: "top", hc: B, glasses: 1, tie: R, pets: [], d: 38, w: -17 },
      { shirt: G, legs: "#5a3a22", skin: "#4a2c18", hat: "beret", hc: R, pets: ["dog", "duck"], d: 62, w: -52 },
      { shirt: T, dress: 1, skin: "#e8b48a", hat: "none", glasses: 1, pets: [], d: 34, w: -26, rtl: 1 },
      { shirt: O, legs: B, skin: "#c98a5a", hat: "cone", hc: G, tash: 1, tie: "#16151a", pets: ["duck"], d: 47, w: -38, rtl: 1 },
      { hound: 1, d: 70, w: -58 }
    ];
    var html = cast.map(function (c) {
      var inner, wdt;
      if (c.hound) { wdt = 124; inner = hound(); } else {
        wdt = 74 + c.pets.length * 70; var lead = "";
        var pets = c.pets.map(function (p, i) { var x = 84 + i * 68; lead += '<path d="M72 79 Q' + (x + 4) + " 104 " + (x + (p === "duck" ? 30 : 36)) + ' 97" fill="none" stroke="#16151a" stroke-width="2.4" stroke-linecap="round"/>'; return pet(p, x); }).join("");
        inner = lead + pets + citizen(c, c.pets.length > 0);
      }
      return '<div class="walker' + (c.rtl ? " rtl" : "") + (c.crew ? " crew" : "") + '" style="--d:' + c.d + "s;--w:" + c.w + 's"><svg width="' + Math.round((wdt + 16) * 1.5) + '" height="222" viewBox="-4 -24 ' + (wdt + 16) + ' 148" aria-hidden="true">' + inner + "</svg></div>";
    }).join("");
    var p = el("div", "parade", html); p.setAttribute("aria-hidden", "true");
    host.insertBefore(p, before);
  }
  // her drones, sweeping the sky above the headline
  function sky(host) {
    var drone = function (top, d, w, rtl, s) {
      return '<div class="drone' + (rtl ? " rtl" : "") + '" style="top:' + top + "%;--d:" + d + "s;--w:" + w + "s;--s:" + s + '"><svg width="150" height="300" viewBox="0 0 100 200" aria-hidden="true">' +
        '<defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".42"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient></defs>' +
        '<g class="dbob"><path class="beam" d="M50 34 L14 196 H86 Z" fill="url(#beam)"/>' +
        '<path d="M14 16 H86" stroke="#16151a" stroke-width="5" stroke-linecap="round"/><path d="M14 16 V10 M86 16 V10" stroke="#16151a" stroke-width="3"/>' +
        '<ellipse class="rotor" cx="14" cy="9" rx="15" ry="3" fill="#e9e4d6" opacity=".75"/><ellipse class="rotor" cx="86" cy="9" rx="15" ry="3" fill="#e9e4d6" opacity=".75"/>' +
        '<rect x="33" y="12" width="34" height="16" rx="6" fill="#2a303c" ' + K + '/><path d="M38 28 L34 36 M62 28 L66 36" stroke="#16151a" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="50" cy="30" r="7" fill="#16151a"/><circle class="eye" cx="50" cy="30" r="3.6" fill="#ff3b2f"/></g></svg></div>';
    };
    var s = el("div", "sky", drone(9, 46, -8, 0, 1) + drone(26, 62, -40, 1, .72) + drone(3, 54, -27, 0, .55));
    s.setAttribute("aria-hidden", "true");
    host.insertBefore(s, host.querySelector(".wrap"));
  }
  // the eye on her posters: it follows the pointer
  function eyeBadge(host) {
    var ring = "ORDERLY CIVIC SOLUTIONS • SHE IS ALWAYS WATCHING • ";
    var b = el("div", "eyebadge", '<svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="ringpath" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0"/></defs>' +
      '<circle cx="100" cy="100" r="96" fill="#f7f2e5" stroke="#16151a" stroke-width="4"/><circle cx="100" cy="100" r="60" fill="none" stroke="#16151a" stroke-width="2"/>' +
      '<g class="ring"><text font-size="15.5" letter-spacing="2.2" fill="#16151a"><textPath href="#ringpath">' + ring + "</textPath></text></g>" +
      '<path d="M52 100 Q100 58 148 100 Q100 142 52 100 Z" fill="#fff" stroke="#16151a" stroke-width="4" stroke-linejoin="round"/>' +
      '<g class="iris"><circle cx="100" cy="100" r="19" fill="#c8362a" stroke="#16151a" stroke-width="3"/><circle cx="100" cy="100" r="8" fill="#16151a"/><circle cx="106" cy="94" r="3" fill="#fff"/></g></svg>');
    host.appendChild(b);
    var iris = b.querySelector(".iris");
    window.addEventListener("mousemove", function (e) {
      var r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), m = Math.max(1, Math.hypot(dx, dy));
      var k = Math.min(1, m / 260); iris.style.transform = "translate(" + (dx / m * 20 * k).toFixed(1) + "px," + (dy / m * 11 * k).toFixed(1) + "px)";
      if (bg) { bg.style.setProperty("--px", ((e.clientX / innerWidth - .5) * -18).toFixed(1) + "px"); }
    }, { passive: true });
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
    if (here !== "legal.html") { parade(head, head.lastChild); sky(head); }
    if (window.innerWidth > 900) { eyeBadge(head); }
    var tear = el("div", "tear"); head.parentNode.insertBefore(tear, head.nextSibling);
    var pc = document.getElementById("phclock");
    var tickClock = function () { var d = new Date(); pc.textContent = "REC " + [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (n) { return (n < 10 ? "0" : "") + n; }).join(":"); };
    tickClock(); setInterval(tickClock, 1000);
  }

  // ---- film strip above the footer
  var foot = document.getElementById("foot");
  if (foot && here !== "legal.html" && here !== "404.html") {
    var imgs = STRIP.map(function (n) { return '<img src="' + IMG + n + '.jpg" alt="In-game screenshot" loading="lazy" data-zoom>'; }).join("");
    var strip = el("div", "strip", '<div class="wrap"><div><span class="kicker">Camera roll</span><h2>Straight from the game</h2></div><span class="tag line">Unedited screenshots &middot; v0.9.9</span></div><div class="strip-track">' + imgs + imgs + "</div>");
    foot.parentNode.insertBefore(strip, foot);
    var words = "<span>Smile</span><span>Clock in</span><span>It is all recorded</span><span>Thank you for your cooperation</span>";
    foot.parentNode.insertBefore(el("div", "bigband", "<div>" + words + words + words + words + "</div>"), strip);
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
