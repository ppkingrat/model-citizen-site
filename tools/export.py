"""Builds assets/data.js for the website straight from the game's source tables, so the site never drifts from the game."""
import re, json, os, sys
SRC = sys.argv[1]; OUT = sys.argv[2]
def rd(n): return open(os.path.join(SRC, n), encoding='utf-8').read()
T = r'TEXT\("((?:[^"\\]|\\.)*)"\)'
def un(s): return s.replace(chr(92) + '"', '"').replace(chr(92) + "'", "'")
goods_h = rd('LineupGoods.h'); unl = rd('LineupUnlocks.h'); dist = rd('LineupDistrict.h'); quests_h = rd('LineupQuests.h'); acts_h = rd('LineupActs.h')
def arr(src, fn):
    m = re.search(fn + r'\(int32 \w+\)\s*\{\s*static const TCHAR\* N\[[^\]]*\] = \{(.*?)\};', src, re.S)
    return [un(x) for x in re.findall(T, m.group(1))] if m else []
skill_ids = re.search(r'enum : int32 \{ (Angling.*?), Count \}', goods_h).group(1).split(', ')
skill_names = arr(goods_h, 'Name'); skill_blurbs = arr(goods_h, 'Blurb')
group = {'Angling':'Water','Sanitation':'Scavenging','Salvage':'Scavenging','Horticulture':'Field and fire','Canteen':'Field and fire','Tailoring':'Field and fire','Filing':'Her work','Queueing':'Her work','Informing':'Her work','Contraband':'Shadow','Tapping':'Shadow'}
perks = {}
for sk, lv, name, desc in re.findall(r'\{ (\w+), (\d+), ' + T + ', ' + T + r' \}', unl):
    if sk in skill_ids: perks.setdefault(sk, []).append({'level': int(lv), 'name': un(name), 'desc': un(desc)})
skills = [{'id': sid, 'name': skill_names[i].title(), 'blurb': skill_blurbs[i], 'group': group.get(sid, ''), 'perks': sorted(perks.get(sid, []), key=lambda p: p['level'])} for i, sid in enumerate(skill_ids)]
cat_names = re.search(r'CatName\(int32 C\)\s*\{\s*static const TCHAR\* N\[\] = \{(.*?)\};', goods_h, re.S)
cat_names = [un(x).title() for x in re.findall(T, cat_names.group(1))]
cat_ids = re.search(r'enum ECat : uint8 \{ (.*?), CatCount \}', goods_h).group(1).split(', ')
items = []
for line in goods_h.splitlines():
    m = re.match(r'\s*\{ (\d+), ' + T + r', (\w+), (\w+), (\d+), (\d+), (\d+),(.*)\},?\s*$', line)
    if not m: continue
    texts = re.findall(T, m.group(8))
    cat = m.group(3)
    items.append({'id': int(m.group(1)), 'name': un(m.group(2)), 'cat': cat_names[cat_ids.index(cat)] if cat in cat_ids else cat, 'rarity': m.group(4), 'level': int(m.group(5)), 'value': int(m.group(6)), 'xp': int(m.group(7)), 'desc': un(texts[-1]) if texts else ''})
npc_names = arr(dist, 'NpcName'); npc_jobs = arr(dist, 'NpcJob')
npc_enum = re.search(r'enum : int32 \{ (NpcFenn.*?) \};', dist).group(1).split(', ')
where = ['Just left of the gate, on Gate Green.', 'Stillwater Pier, west along the path.', 'The Long Grass, north over the old bridge.', 'The Orchard, east along the wall past Maple Rise.', 'Halt 7 on the Sidings, far east along the wall.', 'Lowtown Jetty, on the reservoir, east of everything.']
npcs = [{'name': n.title(), 'job': npc_jobs[i] if i < len(npc_jobs) else '', 'where': where[i] if i < len(where) else ''} for i, n in enumerate(npc_names)]
quests = []
blocks = re.split(r'FQuest& \w+ = Q\.AddDefaulted_GetRef\(\);', quests_h)[1:]
for b in blocks:
    g = lambda pat, d='': (re.search(pat, b) or [None, d])[1]
    giver = g(r'\.Giver = (\w+);')
    stages = [un(x) for x in re.findall(r'(?:TalkTo\(\w+, |Look\(\{[^}]*\}, |S\.Todo = )' + T, b)]
    quests.append({'title': un(g(r'\.Title = ' + T)).title(), 'giver': npc_names[npc_enum.index(giver)].title() if giver in npc_enum else '', 'blurb': un(g(r'\.Blurb = ' + T)), 'stamps': int(g(r'\.Stamps = (\d+)', '0')), 'reward': un(g(r'\.UnlockName = ' + T)).title(), 'rewardDesc': un(g(r'\.UnlockDesc = ' + T)), 'steps': [s.capitalize() for s in stages]})
acts = [{'act': int(a), 'title': un(t).capitalize(), 'line': un(l)} for a, t, l in re.findall(r'\{ (\d), ' + T + ', ' + T + r', [^}]*\}', acts_h)]
act_names = ['', 'Model Citizen', 'After the Bell', 'Papers', 'The East', 'Outside']
combat_h = rd('LineupCombat.h')
kind_names = {'Melee': 'Hand to hand', 'Ranged': 'At a distance', 'Shield': 'Shield', 'Armor': 'Worn'}
item_name = {i['id']: i['name'] for i in items}
arms = []
for line in combat_h.splitlines():
    m = re.match(r'\s*\{ (9\d\d), ' + T + r', (\w+), (\w+), (\d+), ([\d.]+)f, ([\d.]+)f, ([\d.]+)f, ([\d.]+)f, (\d+), (\d+), (\d+), (\d+), (\d+), ' + T + r' \},?\s*$', line)
    if not m: continue
    g = m.groups()
    mats = [('%d x %s' % (int(n), item_name.get(int(i), '?'))) for i, n in ((g[9], g[10]), (g[11], g[12])) if int(i)]
    arms.append({'id': int(g[0]), 'name': un(g[1]), 'kind': kind_names.get(g[2], g[2]), 'rarity': g[3], 'power': int(g[4]), 'reach': round(float(g[5]) / 100, 1), 'swing': float(g[6]), 'breath': round(float(g[7]) * 100), 'mats': mats, 'stamps': int(g[13]), 'desc': un(g[14])})
foes = []
for m in re.finditer(r'\{ ' + T + r', (\d+), (\d+), ([\d.]+)f, ([\d.]+)f, ([\d.]+)f, ([\d.]+)f, ([\d.]+)f, ([\d.]+)f, (\d+), ([\d.]+)f \}', combat_h):
    g = m.groups()
    foes.append({'name': un(g[0]).title(), 'health': int(g[1]), 'damage': int(g[2]), 'stamps': int(g[9])})
base_h = rd('LineupBase.h')
tab_names = {'Build': 'What it is built of', 'Home': 'What you live with', 'Defend': 'What is set for them', 'Show': 'What is for show'}
build = []
for m in re.finditer(r'\{ (\w+), ' + T + r', (\w+), Tab(\w+), (\d+), (\d+), (\d+), (\d+), (true|false), ' + T + r' \}', base_h):
    g = m.groups()
    build.append({'name': un(g[1]), 'tab': tab_names[g[3]], 'health': int(g[4]), 'mat': '%d x %s' % (int(g[6]), item_name.get(int(g[5]), '?')), 'stamps': int(g[7]), 'tiers': g[8] == 'true', 'desc': un(g[9])})
data = {'skills': skills, 'items': items, 'npcs': npcs, 'quests': quests, 'acts': acts, 'actNames': act_names, 'arms': arms, 'foes': foes, 'build': build}
open(OUT, 'w', encoding='utf-8').write('window.MC_DATA = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')
print({k: len(v) for k, v in data.items()}, 'perks', sum(len(s['perks']) for s in skills))
