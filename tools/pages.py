"""Writes the inner pages that share one head and foot. Run from the Website folder: python tools/pages.py"""
HEAD = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>%s — MODEL CITIZEN</title>
<meta name="description" content="%s">
%s
<link rel="stylesheet" href="assets/site.css?v=10">
%s
</head>
<body>
<div id="top"></div>
'''
FOOT = '''
<footer id="foot"></footer>
%s<script src="assets/site.js?v=10"></script>
</body>
</html>
'''


CARDS = ['database', 'game', 'guide', 'index', 'roadmap', 'world']
ICONS = '<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="assets/favicon.svg?v=10" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">'
def social(name, title, desc):
    key = name[:-5]; img = key if key in CARDS else 'index'
    url = 'https://filth.bar/' + name
    if name == '404.html':
        return '<meta name="robots" content="noindex">\n' + ICONS
    return ('<link rel="canonical" href="%s">\n<meta property="og:type" content="website"><meta property="og:site_name" content="MODEL CITIZEN"><meta property="og:url" content="%s">\n'
            '<meta property="og:title" content="%s"><meta property="og:description" content="%s">\n'
            '<meta property="og:image" content="https://filth.bar/assets/share/%s.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="MODEL CITIZEN: a screenshot from the game with the page headline">\n'
            '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="%s"><meta name="twitter:description" content="%s"><meta name="twitter:image" content="https://filth.bar/assets/share/%s.jpg">\n'
            '<meta name="theme-color" content="#0d0e13">\n') % (url, url, title, desc, img, title, desc, img) + ICONS

def page(name, title, desc, body, style='', scripts=''):
    open(name, 'w', encoding='utf-8').write(HEAD % (title, desc, social(name, title + ' — MODEL CITIZEN', desc), style) + body + FOOT % scripts)


# ------------------------------------------------------------------ WORLD
page('world.html', 'The World', 'The District, the valley She says is not there, and what is beyond the wall.', '''
<div class="pagehead"><div class="wrap"><span class="kicker">The world</span><h1>There is nothing<br>further out.</h1><p>That is what the board by the gate says. It shows a green square, one path and a bench. Mr Fenn has mown round a lake that is not on it for thirty years.</p></div></div>

<section><div class="wrap">
  <div class="grid g2" style="align-items:center">
    <figure class="reveal"><img class="shot" src="assets/img/hub_01_her.jpg" alt="The Hall of Citizens" loading="lazy"><figcaption>The Hall of Citizens. She is on every wall.</figcaption></figure>
    <div class="reveal"><span class="kicker">Inside the wall</span><h2>The District</h2>
      <p style="margin-top:14px">A white compound run by Orderly Civic Solutions and the voice that speaks for it. You are given a number, a flat and a job board. Work your shifts, keep your flat nice, smile at the cameras.</p>
      <p>The shifts are party games for one to nine players: stand in the Lineup and do not get picked out, clock in, patrol curfew, have Mandatory Fun, and go to bed at Lights Out.</p>
      <span class="tag">Hall of Citizens</span><span class="tag">The Courtyard</span><span class="tag">Your flat</span><span class="tag">The Job Board</span></div>
  </div>
  <div class="gallery">
    <figure class="reveal"><img src="assets/img/court_2_citizens.jpg" alt="The courtyard" loading="lazy" data-zoom><figcaption>The courtyard. Keep off the grass.</figcaption></figure>
    <figure class="reveal"><img src="assets/img/hub_05_facade.jpg" alt="Her screen on the facade" loading="lazy" data-zoom><figcaption>You are a citizen. You are happy.</figcaption></figure>
    <figure class="reveal"><img src="assets/img/home_8_placed.jpg" alt="Your flat" loading="lazy" data-zoom><figcaption>Your flat. Furniture comes from the Catalogue.</figcaption></figure>
    <figure class="h reveal"><img src="assets/img/face_5_mid.jpg" alt="Citizens lined up" loading="lazy" data-zoom><figcaption>Off time. Everybody is accounted for.</figcaption></figure>
    <figure class="h reveal"><img src="assets/img/08_BigScreenFar.jpg" alt="Her face on the big screen" loading="lazy" data-zoom><figcaption>She knows your name.</figcaption></figure>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <div class="grid g2" style="align-items:center">
    <div class="reveal"><span class="kicker">Outside the gate</span><h2>The Valley</h2>
      <p style="margin-top:14px">A day pass gets you through the gate. Out there is a lake, a river, a pond under her outflow pipe, an old bridge, an orchard, a dead railway and a drowned town. None of it is on her map. All of it is on yours.</p>
      <p>Six people live out here and each of them knows a piece of what is going on. Their jobs teach you the valley. Their quests tell you the truth about it.</p>
      <span class="tag line">Gate Green</span><span class="tag line">Stillwater</span><span class="tag line">Daisy Meadow</span><span class="tag line">The Old Bridge</span><span class="tag line">The Long Grass</span><span class="tag line">The Outflow Pond</span><span class="tag line">The Orchard</span><span class="tag line">The Sidings</span><span class="tag line">Lowtown</span><span class="tag line">The High Field</span></div>
    <figure class="reveal"><img class="shot" src="assets/img/d_11k_high_view.jpg" alt="The valley from above" loading="lazy"><figcaption>None of this is on the approved map.</figcaption></figure>
  </div>
  <div class="grid g3" style="margin-top:44px">
    <figure class="reveal"><img class="shot" src="assets/img/d_11i_nan_pier.jpg" alt="Old Nan's pier" loading="lazy"><figcaption>Stillwater Pier. Old Nan is humming something.</figcaption></figure>
    <figure class="reveal"><img class="shot" src="assets/img/e_17_on_horseback.jpg" alt="Riding a horse in the east" loading="lazy"><figcaption>The east is a long way. Borrow a horse.</figcaption></figure>
    <figure class="reveal"><img class="shot" src="assets/img/e_08_lowtown_from_jetty.jpg" alt="Lowtown from the jetty" loading="lazy"><figcaption>There was a town. It is under the reservoir.</figcaption></figure>
    <figure class="reveal"><img class="shot" src="assets/img/d_11c_bridge.jpg" alt="The Old Bridge" loading="lazy"><figcaption>The Old Bridge. The river is slow here.</figcaption></figure>
    <figure class="reveal"><img class="shot" src="assets/img/e_12_scarecrow.jpg" alt="The High Field" loading="lazy"><figcaption>The High Field. Something is keeping the crows off.</figcaption></figure>
    <figure class="reveal"><img class="shot" src="assets/img/e_13_mast.jpg" alt="The mast" loading="lazy"><figcaption>The Mast. It is how her voice gets everywhere.</figcaption></figure>
  </div>
</div></section>

<section class="dark"><div class="wrap">
  <div class="grid g2" style="align-items:center">
    <figure class="reveal"><img class="shot" src="assets/img/d_24_underbank.jpg" alt="The Underbank" loading="lazy"><figcaption>The Underbank. No sign. That is the point.</figcaption></figure>
    <div class="reveal"><span class="kicker">Under her pipe</span><h2>The Underbank</h2>
      <p style="margin-top:14px">A cave dug into the bank beside her outflow pipe. What you leave there is never inspected. A fence buys what is not approved. There is a bench for sewing pockets into your clothes.</p>
      <p>At the back is the drain. It runs under her wall and comes up inside. It is how you end every night she must not know about.</p></div>
  </div>
</div></section>

<section><div class="wrap">
  <div class="grid g2" style="align-items:center">
    <div class="reveal"><span class="kicker">Through the tunnel</span><h2>The Outside</h2>
      <p style="margin-top:14px">Somebody scratched numbers into the last fence: the ones who got out. Number Seven was one of them. Her camp is in a clearing behind the hill, at the far end of a railway tunnel that was bricked up for a reason.</p>
      <p>Her clock does not run there. North of the camp is the Old Road: wrecks, a petrol station, and Her drones, watching ground she pretends does not exist.</p>
      <span class="tag green">Seven&rsquo;s Camp</span><span class="tag green">The Old Road</span><span class="tag line">The Quarry (planned)</span><span class="tag line">The Fence Line (planned)</span><span class="tag line">The Tower (planned)</span></div>
    <figure class="reveal"><img class="shot" src="assets/img/d_22p_camp.jpg" alt="Seven's camp" loading="lazy"><figcaption>Seven&rsquo;s camp. Nobody is watching.</figcaption></figure>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="kicker">The people</span><h2 class="reveal">Who you will meet</h2>
  <div class="grid g3" id="people" style="margin-top:30px"></div>
  <div class="card red reveal" style="margin-top:34px"><h3>And Her</h3><p style="margin-top:8px">The Operator. A girl&rsquo;s face on every screen, a red bow, a headset. She is unfailingly polite. She runs the gate, the cameras, the lamps, the riders and the duck. Nobody has seen her anywhere except on a screen.</p></div>
</div></section>
''', scripts='''<script src="assets/data.js?v=10"></script>
<script>
  var notes = ["Has mown this valley for thirty years. Knows the approved map is wrong.", "Fishes off the pier and hums a tune she cannot place.", "Lives in the Long Grass. Knows about the numbers on the wire.", "Keeps bees in the Orchard, and listens to the night channel.", "Stationmaster of a halt where no train is supposed to stop.", "Rows the reservoir over what used to be Lowtown."];
  document.getElementById("people").innerHTML = MC_DATA.npcs.map(function (n, i) { return '<div class="card"><h3>' + n.name + '</h3><span class="tag">' + n.job + '</span><p style="margin-top:8px">' + notes[i] + '</p><p class="mute" style="margin:0">' + n.where + "</p></div>"; }).join("");
</script>
''')


# ------------------------------------------------------------------ ROADMAP
def tl(cls, when, title, intro, items, tag=None, img=None):
    t = (' <span class="tag %s">%s</span>' % tag) if tag else ''
    return '<div class="tl %s reveal"><span class="when">%s</span>%s<h3>%s</h3><p style="margin-top:8px">%s</p><ul>%s</ul>%s</div>' % (cls + ('' if cls else ' plan'), when, t, title, intro, ''.join('<li>%s</li>' % i for i in items), ('<figure><img src="assets/img/%s.jpg" alt="%s" loading="lazy" data-zoom></figure>' % (img, title)) if img else '')


road = ''.join([
    tl('done', '2026 &middot; shipped', 'The District', 'The party game it started as.', ['Five shifts for 1 to 9 players: the Lineup, Clock-In, Curfew Patrol, Mandatory Fun, Lights Out', 'Your flat, the Catalogue, furniture and wardrobe', 'Steam friends and invites, voice chat'], ('green', 'Done'), '03_Wide'),
    tl('done', '2026 &middot; shipped', 'The Valley and the Story', 'The gate opens.', ['The valley: lake, river, pond, bridge, orchard, railway, reservoir', 'Eleven skills to level 117, 141 items, six people with jobs and quests', 'Story Mode: eight voiced chapters', 'Horses, the Watchdog, the Underbank and the drain'], ('green', 'Done'), 'd_11k_high_view'),
    tl('done', 'December 2026 &middot; version 0.9.5', 'After the Bell', 'The game gets teeth.', ['Night, heat stars, mounted wardens, the impound crate, breath', 'Three heists: the Kennel, the Gatehouse, the Depot', 'The Acts: a five-act main line through the valley', 'The tunnel, Seven&rsquo;s Camp, the radio and Trust', 'The Old Road: wrecks, drones, and the first combat', 'A proper map, a minimap, and a HUD you can read'], ('green', 'Done'), 'd_22b_wardens'),
    tl('done', 'December 2026 &middot; version 0.9.6', 'Unapproved Conduct', 'You may object.', ['Health and breath, rolls, slides and climbing', 'Sixteen weapons, shields and armor, built at the bench from salvage', 'A run of three blows with a big finish, clean dodges and a perfect block', 'Her people in the valley: Collectors, Clerks, Bailiffs, and the Registrar', 'Friend against friend, if the host allows it: dropped bags and WANTED bounties', 'Alarm waves, senior enemies and a file that remembers how many you put down', 'What comes off her people sells to the fence'], ('green', 'Done'), 'c_01_fight'),
    tl('done', 'December 2026 &middot; version 0.9.7', 'A Place of Your Own', 'A lot outside the gate, and a hammer.', ['A lot for every citizen, kept in your own save: solo, in a friend&rsquo;s game, and across a change of host', 'Twenty-two pieces: floors, walls, doors, windows, stairs, roofs, in scrap wood, sheet metal or concrete', 'Support that matters: take the wall away and the floor above comes down', 'A chest, a bed to get up in, a workbench and a cookfire at home', 'Raids on your chest, and seven things to stop them with'], ('green', 'Done'), 'b_03_fort'),
    tl('now', 'December 2026 &middot; version 0.9.8', 'Your Keys, Your Screen', 'The game learns some manners. This is the build that exists today.', ['Every key can be moved, onto any key or mouse button, and every prompt shows yours', 'The keys stay along the foot of the screen, and one key hides the whole HUD', 'Person and Effects: what you carry and wear beside your bag, with drag to equip', 'Building by number: a tray of pieces with drawings, and a menu you can click', 'Her people in uniform, real ground on your lot, firelight after dark', 'Three new pieces of music, one of them for a fight'], ('red', 'You are here'), 'u_04_people'),
    tl('', 'Early 2027 &middot; planned', 'Version 1.0: The Marshal', 'The valley, finished. The target for a first public release.', ['The Warden Marshal as a real enemy with tells and a counter', 'Heist four: the Relay. Take her voice off the air', 'Crew rescue: free a friend before they are led away', 'More ways out: tripwire, lamp-cutter, decoy whistle', 'Foot patrols, night parcels, and a fuller middle of the map', 'One panel style across the whole HUD'], ('line', 'Planned'), 's_10_c6_riders'),
    tl('', 'Mid 2027 &middot; planned', 'Camp and Craft', 'More to do with the place you built.', ['Build Seven&rsquo;s camp: a stable, a forge, a shared chest', 'Three tiers of crafting and five gear slots', 'Food that matters: eight meals with different effects', 'The Quarry and the Fence Line: ore, and the Tower in the distance', 'Weather, and drones that hunt by day'], ('line', 'Planned'), 'd_41_cooking_fire'),
    tl('', 'Late 2027 &middot; planned', 'Crews', 'Ten of you, properly.', ['Crews with a shared camp, chest and trust', 'Heists that scale with the number of hands', 'Deputy Night: some of you ride as wardens for rating, the rest run', 'Wanted posters, bounties and a crew ledger', 'Dedicated servers you can leave running'], ('line', 'Planned'), 'court_2_citizens'),
    tl('', '2028 &middot; planned', 'The Districts', 'The wall turns out to be one of many.', ['A second district with its own Operator, rules and shifts', 'New country between them: marsh, coast, the ash fields', 'Boats, wagons and seasons', 'Player housing outside the wall', 'Trade between districts, and smuggling routes to run it'], ('line', 'Planned'), 'e_14_wide_east'),
    tl('', 'Late 2028 &middot; planned', 'Loyalists and Outsiders', 'Pick a side. Or sell to both.', ['Two full progression paths: rise in the Ministry, or rise against it', 'Raids on her infrastructure: masts, depots, relay stations', 'Territory: what a crew holds, a crew keeps supplied', 'A living economy with player-run stalls'], ('line', 'Planned'), 'e_13_mast'),
    tl('', '2029 &middot; planned', 'One World', 'Everybody under the same sky.', ['A shared, persistent world: many districts, hundreds of citizens', 'World events: curfews, purges, festivals, the trains', 'The Tower: the long endgame', 'Creator tools: build your own shifts and districts'], ('line', 'Planned'), 's_13_c3_valley'),
])
page('roadmap.html', 'Roadmap to 2029', 'Where MODEL CITIZEN is going, from a party game in a white hall to one shared world.', '''
<div class="pagehead"><div class="wrap"><span class="kicker">Roadmap</span><h1>From one white hall<br>to one whole world.</h1><p>MODEL CITIZEN started as a party game about standing in a line. It is becoming a place: a wilderness outside a wall, on the way to a shared world of many districts. This is the plan, year by year.</p></div></div>
<section><div class="wrap">
  <div class="card red reveal"><h3>Read this first</h3><p style="margin-top:8px">Everything marked <span class="tag line">Planned</span> is an intention, not a promise. Dates are targets. Features will be changed, moved or cut as the game is played and tested. What is marked <span class="tag green">Done</span> is in the game now.</p></div>
  <div class="timeline">''' + road + '''</div>
</div></section>
<section class="dark"><div class="wrap">
  <span class="kicker">The principles</span><h2 class="reveal">What will not change</h2>
  <div class="grid g3" style="margin-top:30px">
    <div class="reveal"><h3>Hard, never confusing</h3><p style="margin-top:8px">One objective on screen. A map that tells you where things are. The challenge is the wardens, not the menus.</p></div>
    <div class="reveal"><h3>Risk is the point</h3><p style="margin-top:8px">The best loot is always somewhere you are not allowed to be, at a time you are not allowed to be there.</p></div>
    <div class="reveal"><h3>Only three currencies</h3><p style="margin-top:8px">Stamps, rating and trust. No premium coins, no fourth thing. If a system is added it has to earn its place.</p></div>
  </div>
  <p style="margin-top:34px"><a class="btn" href="game.html">Back to the game</a></p>
</div></section>
''')

# ------------------------------------------------------------------ DATABASE
page('database.html', 'Database', 'Every skill, perk, item, quest, act, heist and person in MODEL CITIZEN, generated from the game itself.', '''
<div class="pagehead"><div class="wrap"><span class="kicker">The database</span><h1>Everything She<br>has on file.</h1><p>Every skill, perk, item, quest and person in the game. These pages are generated from the game&rsquo;s own data, so they match the current build: version 0.9.7.</p></div></div>
<section><div class="wrap">
  <div class="tabs" id="tabs"></div>
  <div id="view"></div>
</div></section>
''', scripts='<script src="assets/data.js?v=10"></script>\n<script src="assets/db.js?v=10"></script>\n')

# ------------------------------------------------------------------ GUIDE
page('guide.html', 'How to Play', 'How MODEL CITIZEN works: the day, the night, heat, heists and the keys.', '''
<div class="pagehead"><div class="wrap"><span class="kicker">How to play</span><h1>Hard.<br>Never confusing.</h1><p>The short version of everything. In the game, hold TAB at any time for the same thing on one sheet.</p></div></div>

<section><div class="wrap">
  <span class="kicker">Your first hour</span><h2 class="reveal">Start here</h2>
  <div class="gallery">
    <figure class="reveal"><img src="assets/img/run_r1_a.jpg" alt="A shift in the hall" loading="lazy" data-zoom><figcaption>1. Work a shift.</figcaption></figure>
    <figure class="reveal"><img src="assets/img/d_03_exchange_stall.jpg" alt="The Exchange stall by the gate" loading="lazy" data-zoom><figcaption>2. Out the gate. The Exchange is right there.</figcaption></figure>
    <figure class="reveal"><img src="assets/img/d_06_bite.jpg" alt="A fish on the line" loading="lazy" data-zoom><figcaption>3. Follow the card. Catch something.</figcaption></figure>
  </div>
  <div class="grid g2" style="margin-top:28px">
    <div class="card reveal"><h3>1. Work a shift</h3><p style="margin-top:8px">Walk to the Job Board in the courtyard and press E. Any shift earns a DAY PASS, even if you lose.</p></div>
    <div class="card reveal"><h3>2. Go out the gate</h3><p style="margin-top:8px">Your pass only counts down while you are outside. Talk to Mr Fenn, just left of the gate. He starts everything.</p></div>
    <div class="card reveal"><h3>3. Follow the card</h3><p style="margin-top:8px">Top left is your one objective. The red beam in the world, the dotted line on the map (M) and the mark on the compass all point at it.</p></div>
    <div class="card reveal"><h3>4. Sell, and go home</h3><p style="margin-top:8px">The Exchange stall by the gate buys everything. Walk back in before your pass ends. That is a whole safe day.</p></div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="kicker">The words the game uses</span><h2 class="reveal">Glossary</h2>
  <div class="tablewrap reveal" style="margin-top:26px"><table>
    <tr><th>Word</th><th>What it means</th></tr>
    <tr><td><b>Day pass</b></td><td>Your time outside the wall. Shifts earn it. It only runs while you are out.</td></tr>
    <tr><td><b>Rating</b></td><td>How good a citizen She thinks you are. It buys your flat and your passes. Getting caught costs a level.</td></tr>
    <tr><td><b>Stamps</b></td><td>Money. Sell what you gather at the Exchange.</td></tr>
    <tr><td><b>Trust</b></td><td>What Seven thinks of you. Earned at the radio in the camp through the tunnel.</td></tr>
    <tr><td><b>Last call</b></td><td>Three minutes left on your pass. Go home, or decide not to.</td></tr>
    <tr><td><b>Out of bounds</b></td><td>No pass left and still outside. It becomes night.</td></tr>
    <tr><td><b>Heat</b></td><td>The stars. One: keep off the paths. Two: riders hunt you. Three: they ride harder. Stay unseen and it drops.</td></tr>
    <tr><td><b>The drain</b></td><td>At the back of the cave by the pond. The way home nobody searches.</td></tr>
    <tr><td><b>Impound</b></td><td>Caught: your satchel goes in the crate east of the gate. Break it open within two days.</td></tr>
    <tr><td><b>Breath</b></td><td>Running uses it. A meal nearly doubles it.</td></tr>
    <tr><td><b>Skills</b></td><td>Nothing to spend. Do a thing and you get better at it.</td></tr>
    <tr><td><b>The Acts</b></td><td>The valley&rsquo;s story in order, on the objective card whenever nobody is owed anything.</td></tr>
    <tr><td><b>Heist</b></td><td>One of her strongboxes. Once a day each. Pays more every time you clear it.</td></tr>
  </table></div>
</div></section>

<section class="dark"><div class="wrap">
  <span class="kicker">When they come for you</span><h2 class="reveal">Getting away</h2>
  <div class="gallery" style="margin-bottom:44px">
    <figure class="h reveal"><img src="assets/img/s_09_c6_dusk.jpg" alt="Dusk in the valley" loading="lazy" data-zoom><figcaption>Dusk. Her lamps come on along the paths.</figcaption></figure>
    <figure class="h reveal"><img src="assets/img/s_15_c7_horse.jpg" alt="Mounted wardens at night" loading="lazy" data-zoom><figcaption>Two stars. The riders are down off the ridge.</figcaption></figure>
  </div>
  <div class="grid g3" style="margin-top:28px">
    <div class="reveal"><h3>Water</h3><p style="margin-top:8px">A horse wades at half speed. Cross a river and you have bought yourself a lead.</p></div>
    <div class="reveal"><h3>Long grass</h3><p style="margin-top:8px">Stand completely still in it and they ride straight past. Move and they have you.</p></div>
    <div class="reveal"><h3>The cave</h3><p style="margin-top:8px">They will not ride into it. The drain at the back takes you home clean.</p></div>
    <div class="reveal"><h3>A fish (G)</h3><p style="margin-top:8px">Thrown at a rider within ten metres. The horse shies for six seconds. Costs you the fish.</p></div>
    <div class="reveal"><h3>Smoke (Z)</h3><p style="margin-top:8px">Burn two rags. For ten seconds no rider can see you, and they search where the smoke was.</p></div>
    <div class="reveal"><h3>Time</h3><p style="margin-top:8px">Seventy-five seconds unseen takes a star off. It never drops below one: the way home is the drain.</p></div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="kicker">Since 0.9.6</span><h2 class="reveal">Fighting</h2>
  <p class="reveal" style="margin-top:14px">Out in the valley only. Inside her walls nobody can touch anybody.</p>
  <div class="grid g3" style="margin-top:28px">
    <div class="reveal"><h3>Draw (R)</h3><p style="margin-top:8px">R takes out what you hit with. R again for what shoots, once more to put it away. Click to swing or loose.</p></div>
    <div class="reveal"><h3>Three in a row</h3><p style="margin-top:8px">Keep clicking. The third blow is slow, hits nearly twice as hard and knocks them back. The pips above your health show where you are.</p></div>
    <div class="reveal"><h3>Roll (CTRL)</h3><p style="margin-top:8px">Costs breath. Roll as the blow comes down and it goes past you: CLEAN, and you get breath back.</p></div>
    <div class="reveal"><h3>Shield (right click)</h3><p style="margin-top:8px">Stops more than half of what it is pointed at. Raise it at the last instant and the blow is TURNED: no damage, and they are left open. A red ROLL mark means a shield will not help.</p></div>
    <div class="reveal"><h3>On the floor</h3><p style="margin-top:8px">No health and you are SUBDUED for five seconds. Three things from your bag drop where you fell. Go back for them.</p></div>
    <div class="reveal"><h3>The bench</h3><p style="margin-top:8px">The back of the Underbank. Weapons, shields and armor are built from salvage and stamps. What you take off her people sells to the fence.</p></div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="kicker">New in 0.9.8</span><h2 class="reveal">Your keys and your things</h2>
  <p class="reveal" style="margin-top:14px">The keys you need are along the foot of the screen, and they change with what you are doing. Every one of them can be moved.</p>
  <div class="grid g3" style="margin-top:28px">
    <div class="reveal"><h3>Change keys</h3><p style="margin-top:8px">ESC, then CHANGE KEYS. Click a key and press what you want it on: any key, or any button on your mouse. ESC leaves it as it was.</p></div>
    <div class="reveal"><h3>Person and Effects (I)</h3><p style="margin-top:8px">What is on you, what you own, and your bag, side by side. Drag a weapon, shield or armor onto yourself, or right click it. Drag things round the bag.</p></div>
    <div class="reveal"><h3>The screen</h3><p style="margin-top:8px">F9 hides the whole HUD and brings it back. TAB opens and shuts How It Works. ALT lets the pointer out, to click a key instead of pressing it.</p></div>
  </div>
</div></section>

<section><div class="wrap">
  <span class="kicker">Out in the valley</span><h2 class="reveal">Building</h2>
  <p class="reveal" style="margin-top:14px">Out in the valley you are given a lot. What you build on it is in your own save: it is there alone, in a friend&rsquo;s game, and after the host changes.</p>
  <div class="grid g3" style="margin-top:28px">
    <div class="reveal"><h3>The hammer (B)</h3><p style="margin-top:8px">B on your lot takes it out. B anywhere else points you home. 1 to 7 pick the piece. TAB is the next of Build, Home, Defend and Show. Q opens every piece at once, to click.</p></div>
    <div class="reveal"><h3>Putting it up</h3><p style="margin-top:8px">Click to place; hold to keep laying. R turns it, V raises it a storey. Point at a wall and the next one goes on top.</p></div>
    <div class="reveal"><h3>Green, amber, red</h3><p style="margin-top:8px">Green is sound. Amber is as far as it will reach. Red tells you why not. An upstairs floor needs a wall under it or a floor beside it.</p></div>
    <div class="reveal"><h3>Taking it down</h3><p style="margin-top:8px">Right click, and you get everything back. F mends a piece for nothing, or makes it of sheet metal, then concrete.</p></div>
    <div class="reveal"><h3>Home</h3><p style="margin-top:8px">A chest for what you do not want to lose. A bed: subdued, you get up there. A workbench. A cookfire to mend by.</p></div>
    <div class="reveal"><h3>Raids</h3><p style="margin-top:8px">A dozen pieces up and you at home, and she sends some. Half a minute of warning. They go for the chest: put down the one carrying your things and they drop.</p></div>
  </div>
</div></section>

<section class="alt"><div class="wrap">
  <span class="kicker">Keys</span><h2 class="reveal">Controls</h2>
  <div class="tablewrap reveal" style="margin-top:26px"><table>
    <tr><th>Key</th><th>Does</th><th>Key</th><th>Does</th></tr>
    <tr><td><b>W A S D</b></td><td>Walk</td><td><b>SHIFT</b></td><td>Run (uses breath outside)</td></tr>
    <tr><td><b>E</b></td><td>Use, talk, hold to search or crack</td><td><b>M</b></td><td>The map of the whole valley</td></tr>
    <tr><td><b>TAB</b></td><td>Hold for How It Works</td><td><b>K</b></td><td>Skills and what each level gives</td></tr>
    <tr><td><b>G</b></td><td>Throw a fish (the dog, or a horse)</td><td><b>Z</b></td><td>Smoke pot, out of two rags</td></tr>
    <tr><td><b>F</b></td><td>Throw a stone (the Old Road)</td><td><b>X</b></td><td>Auto-run</td></tr>
    <tr><td><b>Mouse</b></td><td>Hold to cast when at the water</td><td><b>V</b></td><td>Push to talk</td></tr>
    <tr><td><b>CTRL</b></td><td>Roll, hop back or slide</td><td><b>R</b></td><td>Draw a weapon, or put it away</td></tr>
    <tr><td><b>Q</b></td><td>Smile</td><td><b>ESC</b></td><td>Menu and settings</td></tr>
  </table></div>
  <p class="mute" style="margin-top:16px">Playing with friends needs Steam running, and everybody on the same version.</p>
  <p style="margin-top:24px"><a class="btn" href="database.html">Look something up</a></p>
</div></section>
''')

# ------------------------------------------------------------------ LEGAL
page('legal.html', 'Legal', 'Terms of use, privacy, the roadmap disclaimer, credits and the content notice for the MODEL CITIZEN website.', '''
<div class="pagehead"><div class="wrap"><span class="kicker">The small print</span><h1>Legal</h1><p>Plain words about this website and the game it describes. Last updated December 2026.</p></div></div>
<section><div class="wrap" style="max-width:860px">
  <h2 id="terms">Terms of use</h2>
  <p style="margin-top:14px">This website is provided for information about MODEL CITIZEN, a video game in development. By using the site you agree to these terms. If you do not agree, please do not use the site.</p>
  <p>The site and everything on it is provided &ldquo;as is&rdquo;, without warranties of any kind. We try to keep it accurate, but the game changes often and pages may be out of date or wrong. To the fullest extent the law allows, the creators of MODEL CITIZEN are not liable for any loss arising from use of, or reliance on, this site.</p>
  <p>You may link to the site and quote short passages with credit. You may not copy the site, its artwork, audio, writing or data wholesale, or use them to make another product, without written permission.</p>

  <h2 id="roadmap" style="margin-top:54px">Roadmap disclaimer</h2>
  <p style="margin-top:14px">The roadmap and every statement on this site about future features, content, dates, platforms or scale describe current intentions only. They are forward-looking, uncertain, and not a commitment, guarantee or offer. Development plans change. Anything described as planned may be altered, delayed or cancelled without notice.</p>
  <p>Do not buy, pre-order or otherwise spend money on the strength of a planned feature. Judge the game by what is in it on the day.</p>

  <h2 id="privacy" style="margin-top:54px">Privacy</h2>
  <p style="margin-top:14px">This site does not use cookies, analytics, advertising or tracking scripts, and it has no accounts, forms or comments. We do not collect personal information through it.</p>
  <p>The site is hosted on GitHub Pages. Like any web host, GitHub receives technical information such as your IP address when your browser requests a page, and may log it for security and operations under its own privacy statement. We do not receive or use those logs to identify visitors.</p>
  <p>The landing page plays short audio clips only after you click. Nothing is recorded: the site never asks for your microphone or camera. The &ldquo;citizen number&rdquo; and &ldquo;joy rating&rdquo; shown there are made up in your browser for effect and are not stored or sent anywhere.</p>

  <h2 id="content" style="margin-top:54px">Content notice</h2>
  <p style="margin-top:14px">MODEL CITIZEN is fiction and satire. It depicts surveillance, authoritarian control, pursuit and capture, cartoon violence and dark humour. Orderly Civic Solutions, the Ministry, the Operator and every character are invented. Any resemblance to real organisations or people, living or dead, is coincidental.</p>
  <p>The game has not yet been rated by any ratings board.</p>

  <h2 id="credits" style="margin-top:54px">Credits and licences</h2>
  <p style="margin-top:14px">MODEL CITIZEN, its name, logo, characters, artwork, writing, music and audio are &copy; their creators. All rights reserved.</p>
  <p>Character voices in the game and on this site are synthesised using a licensed text-to-speech service.</p>
  <p>Typefaces: Bebas Neue, Special Elite and Patrick Hand, each used under its open font licence (SIL Open Font License or Apache License 2.0).</p>
  <p>The game is built with Unreal Engine. Unreal and its logo are trademarks or registered trademarks of Epic Games, Inc. in the United States and elsewhere. Steam and the Steam logo are trademarks and/or registered trademarks of Valve Corporation. All other trademarks are the property of their owners. This project is not affiliated with, sponsored by or endorsed by any of them.</p>

  <h2 id="contact" style="margin-top:54px">Contact</h2>
  <p style="margin-top:14px">A contact address for press, permissions and legal notices will be posted here before the game&rsquo;s public release.</p>
  <p class="mute">Nothing on this page is legal advice.</p>
</div></section>
''')

page('404.html', 'Not approved', 'This page is not on the approved map.', '''
<div class="pagehead" style="min-height:70vh;display:flex;align-items:center"><div class="wrap"><span class="kicker">Error 404</span><h1>There is nothing<br>further out.</h1><p>This page is not on the approved map. Thank you for not looking.</p><p style="margin-top:26px"><a class="btn" href="/">Return to the District</a></p></div></div>
''')
print('pages written')
