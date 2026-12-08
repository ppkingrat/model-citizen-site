// Shared chrome for every inner page: the top bar, the footer with the legal text, and reveal-on-scroll.
(function () {
  var pages = [["game.html", "The Game"], ["world.html", "The World"], ["database.html", "Database"], ["guide.html", "How to Play"], ["roadmap.html", "Roadmap"]];
  var here = location.pathname.split("/").pop() || "index.html";
  var top = document.getElementById("top");
  if (top) {
    top.className = "top";
    top.innerHTML = '<div class="wrap"><a class="brand" href="index.html"><i></i>MODEL CITIZEN</a><button class="burger" aria-label="Menu">MENU</button><nav class="nav">' +
      pages.map(function (p) { return '<a href="' + p[0] + '"' + (p[0] === here ? ' class="on"' : "") + ">" + p[1] + "</a>"; }).join("") + "</nav></div>";
    top.querySelector(".burger").addEventListener("click", function () { top.querySelector(".nav").classList.toggle("open"); });
  }
  var foot = document.getElementById("foot");
  if (foot) {
    foot.innerHTML = '<div class="wrap"><div class="grid g4">' +
      '<div><h3>MODEL CITIZEN</h3><p>A multiplayer double-life game. Be the perfect citizen by day. Be something else after the bell.</p><p class="hand" style="font-size:19px;color:#e8685b">She is always watching.</p></div>' +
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
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
})();
