// The database page: tabs over window.MC_DATA (generated from the game's source by tools/export.py).
(function () {
  var D = window.MC_DATA, view = document.getElementById("view"), tabsEl = document.getElementById("tabs");
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function nice(s) { return String(s).replace(/'S\b/g, "'s"); }
  var rarName = { Junk: "Junk", Common: "Common", Uncommon: "Uncommon", Rare: "Rare", Epic: "Exceptional", Legendary: "Legendary" };
  var rarOrder = ["Junk", "Common", "Uncommon", "Rare", "Epic", "Legendary"];
  var heists = [
    { name: "The Kennel", where: "Behind the Watchdog's hut in the Long Grass, north over the old bridge.", when: "Any time", how: "Throw the dog a fish (G), then hold E on the strongbox for ten seconds.", risk: "The alarm: your pass is cut to three minutes, or three stars if you have none.", pay: "60 stamps, +40 each tier, up to 300.", first: "The dog whistle: the Watchdog is yours." },
    { name: "The Gatehouse", where: "The Captain's locker, against her wall west of the gate.", when: "Night only", how: "Hold E for twelve seconds, never while the lamp over the gate is on you. It sweeps past every 24 seconds.", risk: "Lit at the lock: two stars and start again. Open: three stars.", pay: "120 stamps, +60 each tier, up to 480.", first: "The forged pass: every day pass is ten minutes longer." },
    { name: "The Depot", where: "Three freight crates along the Sidings at Halt 7, far east.", when: "Night only, after the Gatehouse", how: "Six seconds a crate. The first one sounds the Marshal's horn and starts an eighty-second clock for the other two.", risk: "Three stars from the first crate. Out of time: locked until tomorrow, nothing paid.", pay: "250 stamps, +100 each tier, up to 650.", first: "The tunnel key: the way to the Outside." },
    { name: "The Relay", where: "The Mast.", when: "Planned", how: "Take her voice off the air.", risk: "Not in the game yet.", pay: "Not in the game yet.", first: "Not in the game yet." }
  ];
  var radio = [["Feed the camp", "Bring three fish to the radio.", "+1 trust, 50 stamps"], ["Bandages", "Bring four rags (plain junk).", "+1 trust, 50 stamps"], ["Hurt her", "Clear any heist or down a drone that day, then say so.", "+2 trust, 120 stamps"]];
  var trust = [["3", "Seven's pack", "Two more satchel slots, for good."], ["6", "Runner's lungs", "Six more seconds of running on a breath."], ["10", "A name on the fence", "Your number is scratched on the last fence with the others."]];

  var HEADS = {
    skills: ["d_40_skills_eleven", "03-A", "Eleven aptitudes. Nothing to spend: do the thing and you get better at it."],
    items: ["d_25_fence", "03-B", "Everything you can catch, dig up, grow, cook, sew or buy, and what the fence pays for it."],
    quests: ["d_11e_moss_camp", "03-C", "One quest from each person in the valley. Each ends with something you keep for good."],
    acts: ["s_15_c7_horse", "03-D", "The valley\u2019s main line, in order, from your first fish to the Old Road."],
    heists: ["d_22i_gatehouse", "03-E", "Her strongboxes. Once a day each, and they pay more every time."],
    people: ["e_07_rook", "03-F", "Six people live out here. Each one knows a piece of what is going on."]
  };
  var tabs = {
    skills: ["Skills", function () {
      var groups = [];
      D.skills.forEach(function (s) { if (groups.indexOf(s.group) < 0) { groups.push(s.group); } });
      return '<p class="lead">Eleven skills, each to level 117. There is nothing to spend: do the thing and you get better at it. Open one to see every perk.</p>' + groups.map(function (g) {
        var note = g === "Her work" ? " &middot; raises your rating" : g === "Shadow" ? " &middot; behind her back" : "";
        return '<h3 style="margin:34px 0 14px">' + esc(g) + '<span class="mute" style="font-family:Elite;font-size:16px;letter-spacing:0">' + note + "</span></h3>" + D.skills.filter(function (s) { return s.group === g; }).map(function (s) {
          return '<div class="card" style="margin-bottom:16px"><details><summary>' + esc(s.name) + ' <span class="tag line" style="margin-left:8px">' + s.perks.length + " perks</span></summary><p style=\"margin-top:10px\">" + esc(s.blurb) + '</p><div class="tablewrap" style="box-shadow:none"><table><tr><th class="num" style="width:90px">Level</th><th>Perk</th><th>What it does</th></tr>' +
            s.perks.map(function (p) { return '<tr><td class="num">' + p.level + "</td><td><b>" + esc(p.name) + "</b></td><td>" + esc(p.desc) + "</td></tr>"; }).join("") + "</table></div></details></div>";
        }).join("");
      }).join("");
    }],
    items: ["Items", function () {
      var cats = []; D.items.forEach(function (i) { if (cats.indexOf(i.cat) < 0) { cats.push(i.cat); } });
      setTimeout(bindItems, 0);
      return '<p class="lead">All ' + D.items.length + ' things you can catch, dig up, grow, cook, sew or buy. Click a column to sort.</p><div class="tools"><input id="q" type="search" placeholder="Search items..." aria-label="Search items"><select id="cat" aria-label="Category"><option value="">All categories</option>' + cats.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("") + '</select><select id="rar" aria-label="Rarity"><option value="">Any rarity</option>' + rarOrder.map(function (r) { return '<option value="' + r + '">' + rarName[r] + "</option>"; }).join("") + '</select></div><div class="tablewrap"><table id="itemTable"></table></div><p class="mute" id="count" style="margin-top:12px"></p>';
    }],
    quests: ["Quests", function () {
      return '<p class="lead">Six quests, one from each person in the valley. Each ends with something you keep for good. Steps are listed without the answers.</p>' + D.quests.map(function (q) {
        return '<div class="card red" style="margin-bottom:20px"><h3>' + esc(nice(q.title)) + '</h3><span class="tag">From ' + esc(q.giver) + '</span><span class="tag gold">' + q.stamps + ' stamps</span><p style="margin-top:10px">' + esc(q.blurb) + "</p><p><b>You keep:</b> " + esc(nice(q.reward)) + ". " + esc(q.rewardDesc) + '</p><details><summary>The steps</summary><ol class="steps">' + q.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol></details></div>";
      }).join("");
    }],
    acts: ["The Acts", function () {
      var out = '<p class="lead">The valley in order. Whenever nobody is owed anything, the objective card shows your next step. Every step pays stamps once.</p>';
      for (var a = 1; a <= 5; a++) {
        var steps = D.acts.filter(function (s) { return s.act === a; });
        out += '<div class="card" style="margin-bottom:20px"><span class="kicker">Act ' + a + "</span><h3>" + esc(D.actNames[a]) + '</h3><ol class="steps">' + steps.map(function (s) { return "<li><b>" + esc(s.title) + ".</b> " + esc(s.line) + ' <span class="mute">(' + 40 * a + " stamps)</span></li>"; }).join("") + "</ol></div>";
      }
      return out;
    }],
    heists: ["Heists", function () {
      return '<p class="lead">Her strongboxes. Once a day each, marked on your map, and they pay more every time you clear them.</p><div class="grid g2">' + heists.map(function (h) {
        return '<div class="card red"><h3>' + h.name + '</h3><span class="tag ' + (h.when === "Planned" ? "line" : h.when.indexOf("Night") === 0 ? "red" : "green") + '">' + h.when + '</span><p style="margin-top:10px"><b>Where:</b> ' + h.where + "</p><p><b>How:</b> " + h.how + "</p><p><b>Risk:</b> " + h.risk + "</p><p><b>Pays:</b> " + h.pay + '</p><p style="margin:0"><b>First clear:</b> ' + h.first + "</p></div>";
      }).join("") + '</div><h3 style="margin:44px 0 14px">Seven\'s radio</h3><p>At the camp through the tunnel. Three jobs a day.</p><div class="tablewrap"><table><tr><th>Job</th><th>What to do</th><th>Pays</th></tr>' + radio.map(function (r) { return "<tr><td><b>" + r[0] + "</b></td><td>" + r[1] + "</td><td>" + r[2] + "</td></tr>"; }).join("") + '</table></div><h3 style="margin:34px 0 14px">What trust buys</h3><div class="tablewrap"><table><tr><th class="num" style="width:90px">Trust</th><th>Reward</th><th>What it does</th></tr>' + trust.map(function (t) { return '<tr><td class="num">' + t[0] + "</td><td><b>" + t[1] + "</b></td><td>" + t[2] + "</td></tr>"; }).join("") + "</table></div>";
    }],
    people: ["People", function () {
      return '<p class="lead">Six people live in the valley. Each has a chain of jobs, a daily job once the chain is done, and one quest.</p><div class="tablewrap"><table><tr><th>Name</th><th>What they do</th><th>Where to find them</th><th>Their quest</th></tr>' + D.npcs.map(function (n) {
        var q = D.quests.filter(function (x) { return x.giver === n.name; })[0];
        return "<tr><td><b>" + esc(n.name) + "</b></td><td>" + esc(n.job) + "</td><td>" + esc(n.where) + "</td><td>" + (q ? esc(nice(q.title)) : "") + "</td></tr>";
      }).join("") + '</table></div><div class="grid g2" style="margin-top:30px"><div class="card"><h3>The Watchdog</h3><p style="margin-top:8px">Lives in the Long Grass. Chases strangers. Feed it fish and it calms down. Clear the Kennel and it is yours: it follows you and digs things up.</p></div><div class="card"><h3>The wardens</h3><p style="margin-top:8px">Mounted, in her grey, a red lamp each. One rider alone, two at three stars, three for a crew. They cannot follow you into the cave or through the tunnel.</p></div><div class="card"><h3>Number Seven</h3><p style="margin-top:8px">Got out years ago. Speaks through the radio at the camp. Pays in trust.</p></div><div class="card"><h3>Her drones</h3><p style="margin-top:8px">Over the wrecks on the Old Road. One that gets on top of you drops you at the tree line and takes 40 stamps. Two stones (F) bring one down.</p></div></div>';
    }]
  };

  var sortKey = "level", sortDir = 1;
  function bindItems() {
    var q = document.getElementById("q"), cat = document.getElementById("cat"), rar = document.getElementById("rar"), table = document.getElementById("itemTable");
    if (!table) { return; }
    var cols = [["name", "Name"], ["cat", "Category"], ["rarity", "Rarity"], ["level", "Level", 1], ["value", "Stamps", 1], ["xp", "XP", 1], ["desc", "Notes"]];
    function draw() {
      var text = q.value.toLowerCase(), rows = D.items.filter(function (i) { return (!cat.value || i.cat === cat.value) && (!rar.value || i.rarity === rar.value) && (!text || (i.name + " " + i.desc + " " + i.cat).toLowerCase().indexOf(text) >= 0); });
      rows.sort(function (a, b) {
        var x = sortKey === "rarity" ? rarOrder.indexOf(a.rarity) : a[sortKey], y = sortKey === "rarity" ? rarOrder.indexOf(b.rarity) : b[sortKey];
        return (x < y ? -1 : x > y ? 1 : a.id - b.id) * sortDir;
      });
      table.innerHTML = "<tr>" + cols.map(function (c) { return '<th data-k="' + c[0] + '"' + (c[2] ? ' class="num"' : "") + ">" + c[1] + (sortKey === c[0] ? (sortDir > 0 ? " &#9650;" : " &#9660;") : "") + "</th>"; }).join("") + "</tr>" + rows.map(function (i) {
        return "<tr><td><b>" + esc(i.name) + "</b></td><td>" + esc(i.cat) + '</td><td><span class="rar r-' + i.rarity + '">' + (rarName[i.rarity] || i.rarity) + '</span></td><td class="num">' + i.level + '</td><td class="num">' + i.value + '</td><td class="num">' + i.xp + "</td><td>" + esc(i.desc) + "</td></tr>";
      }).join("");
      document.getElementById("count").textContent = rows.length + " of " + D.items.length + " items";
      table.querySelectorAll("th").forEach(function (th) { th.addEventListener("click", function () { var k = th.getAttribute("data-k"); if (k === sortKey) { sortDir = -sortDir; } else { sortKey = k; sortDir = 1; } draw(); }); });
    }
    q.addEventListener("input", draw); cat.addEventListener("change", draw); rar.addEventListener("change", draw);
    draw();
  }

  function show(key) {
    if (!tabs[key]) { key = "skills"; }
    tabsEl.innerHTML = Object.keys(tabs).map(function (k) { return '<button type="button" data-k="' + k + '"' + (k === key ? ' class="on"' : "") + ">" + tabs[k][0] + "</button>"; }).join("");
    tabsEl.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () { location.hash = b.getAttribute("data-k"); }); });
    var h = HEADS[key];
    view.innerHTML = '<div class="dbhead"><img src="assets/img/' + h[0] + '.jpg" alt="" data-zoom><div><span class="kicker" style="color:#ff5a4a">File ' + h[1] + "</span><h2>" + tabs[key][0] + "</h2><p>" + h[2] + "</p></div></div>" + tabs[key][1]();
    view.style.animation = "none"; void view.offsetWidth; view.style.animation = "";
    if (window.MC_watch) { window.MC_watch(view); }
  }
  window.addEventListener("hashchange", function () { show(location.hash.slice(1)); window.scrollTo({ top: tabsEl.offsetTop - 90, behavior: "smooth" }); });
  show(location.hash.slice(1));
})();
