(function () {
'use strict';

/* ---------- content ---------- */
var EMAIL = 'quinnkeegan99@gmail.com';
var RESUME = 'assets/Keegan_Quinn_Resume.pdf';

var PROJ = [
  { name: 'Rear Knuckle Design', tags: 'UBC Baja SAE · SolidWorks · Ansys FEA', status: 'In progress',
    summary: 'An ongoing project: the rear knuckle for Roxanne, UBC Baja\'s car for the 2027 Arizona competition. It ties the hub, trailing arm and toe link together, and the goal was to make it as light as possible while still surviving the hits of off-road racing.',
    stats: [['Status', 'In progress · Design Review 1 passed Nov 2026'], ['Material', 'CNC-machined aluminium'], ['Peak design load', '1,965 lbf'], ['Tools', 'SolidWorks · Ansys']],
    sections: [
      ['Interfaces', 'The hub spins on two bearings inside the knuckle: it slides in until its shoulder seats against the inboard bearing, and a spiral retaining ring locks the outboard one. The toe link attaches through a rod end on a 3/8-24 Grade 8 bolt into a HeliCoil insert, so toe stays adjustable. The trailing arm and radius rods connect through two ears, each carrying an SKF GE 12 C spherical plain bearing on a single through-bolt.'],
      ['Load cases', 'I sized the part around three worst cases, each checked by hand calculation and then FEA: a lateral hit to the front of the tire while sliding into a rock, car or barrier (2.25× the weight of car and driver, about 1,474 lbf); an inline hit when the wheel is stopped dead by a rock, rut or log (3×, about 1,965 lbf); and a vertical hit when landing a jump at full droop or full compression (3×, about 1,965 lbf).'],
      ['What the analysis showed', 'The FEA came back with large factors of safety across the body, which points the next round at weight savings. Detailed checks on the critical features found the tightest margins at the trailing-arm ears (bearing static rating, tension across the hole and shear-out, with safety factors of roughly 1.4 to 2.6) and the toe-link bolt in bending (about 1.3). Swapping to a GEH 12 C bearing would lift the ear-bearing margin from 1.8 to 2.85.'],
      ['Compared with the last knuckle', 'The previous rear knuckle was 7075 aluminium, machined overseas, with HeliCoils for the toe link and spacers on the trailing arm for the radius rods. This design adapts to the new suspension geometry and is aimed squarely at cutting weight.'],
      ['Also on this part: an IMU mount', 'To collect suspension data, I worked an IMU mount into the design: a modified aluminium spacer above the knuckle replaces a standard one and carries a 3D-printed housing for a BMI088 IMU. The spacer stays aluminium because the clamping load runs straight through it.'],
      ['What\'s next', 'The design is still in progress. Next I\'m taking material out where the safety factors allow, get an accurate machining quote, and balance cost against weight savings before the next design review.']
    ],
    imgs: [['assets/knuckle-render.jpg', 'The rear knuckle in SolidWorks'], ['assets/knuckle-section.jpg', 'Section view: hub bearings and retaining ring'], ['assets/knuckle-side.jpg', 'Side profile with the trailing-arm ears and toe-link mount'], ['assets/knuckle-fea-stress.jpg', 'Ansys FEA: stress under the inline load case'], ['assets/knuckle-fea-fos.jpg', 'Ansys FEA: safety factor under the lateral load case'], ['assets/knuckle-imu-mount.jpg', 'The IMU mount on the knuckle assembly']] },
  { name: 'Electronic Suspension Cover', tags: 'UBC Baja SAE · CAD · 3D printing',
    summary: 'A watertight, 3D-printed enclosure that protects the electronics and gears of the Baja car\'s electronic suspension from mud, water and snow, without making them hard to service in the pits.',
    stats: [['Team', 'UBC Baja SAE'], ['Material', 'PLA, 3D printed'], ['Sealing', 'O-ring · RTV · grommets'], ['Access', '4 bolts into M3 heat-set inserts']],
    sections: [
      ['The problem', 'The electronic suspension hardware sits low on an off-road car, right where mud, water and snow get thrown. It needed real sealing, but it also had to come apart quickly whenever something needed fixing between runs.'],
      ['The design', 'I designed a PLA enclosure with an O-ring-sealed lid held down by four bolts. The bolts thread into M3 heat-set inserts, so the lid can come off again and again without stripping plastic threads. Wire grommets let the cables pass through without opening a leak path, and the seams are finished with RTV sealant.'],
      ['The result', 'A sealed housing that keeps the electronics and gear mechanism protected in the dirt, and opens with four bolts when the team needs to get inside.']
    ],
    imgs: ['assets/esc-1.jpg', 'assets/esc-2.jpg', 'assets/esc-3.jpg'] },
  { name: 'Robot Scoring Arm', tags: 'FTC robotics · Build Captain',
    summary: 'The robot\'s main scoring mechanism, which I designed and built as Build Captain of Rundle Robotics: a long-reach linear slide on a pivoting arm that could score consistently at height.',
    stats: [['Role', 'Build Captain'], ['Reach', '97.6 cm extension'], ['Drive', 'Worm-geared arm pivot'], ['Season result', '1st at regional qualifier']],
    sections: [
      ['The problem', 'Scoring meant reaching a long way out and up, and holding that position steadily. An arm carrying a fully extended slide puts a large load on its pivot, and a normal gearbox would let that weight drive the arm back down.'],
      ['The design', 'I paired a Viper linear slide, extending to 97.6 cm, with a worm-gear drive at the arm pivot. Worm gears resist being back-driven, so the arm holds its angle under the weight of the extended slide instead of sagging, and the motor isn\'t fighting gravity to stay in place.'],
      ['My role', 'As Build Captain I led the design and manufacturing of the mechanism, from concept through building and tuning it for competition.'],
      ['The result', 'A mechanism the team could rely on to score consistently, and part of the robot that took first place at our regional qualifier.']
    ],
    imgs: [] },
  { name: 'Robot Climbing System', tags: 'FTC robotics · structural design',
    summary: 'A two-arm pivot climber that lifts the entire robot onto a rung 20 inches off the ground for end-game points.',
    stats: [['Role', 'Led the mechanism'], ['Lift', 'Full robot to a 20 in rung'], ['Layout', 'Two-arm pivot'], ['Season result', '1st at regional qualifier']],
    sections: [
      ['The problem', 'The end game asked the robot to hang from a rung 20 inches up: the whole robot\'s weight carried through one mechanism, deployed reliably at the end of a match.'],
      ['The design', 'I led a two-arm pivot design. Using two arms spreads the robot\'s weight across both sides and keeps it level as it lifts, and the pivot gives a simple, repeatable motion from stowed to hanging.'],
      ['Testing', 'We load-tested the climber before competition so we could trust it with the full weight of the robot on match day.'],
      ['The result', 'A climb we could count on, which helped us secure first place at our regional qualifier.']
    ],
    imgs: [] },
  { name: 'Rundle Robotics Program', tags: 'leadership · program management',
    summary: 'When our coach left and the robotics program at my school was about to shut down, I led the students who fought to keep it alive, and we saved it.',
    stats: [['Role', 'Student lead, later Build Captain'], ['Challenge', 'Program facing shutdown'], ['Outcome', 'Funding secured, team rebuilt'], ['Final season', '1st at regional qualifier']],
    sections: [
      ['The situation', 'Rundle Robotics lost its coach, and without an adult lead the program was set to be shut down. For a lot of us it was the main place to learn hands-on engineering.'],
      ['What I did', 'I organised a group of students and led a presentation to the school board making the case for the program. Once it was approved, we secured funding and rebuilt the team\'s operations from scratch.'],
      ['What came next', 'In my final season I served as Build Captain, designing the robot\'s scoring and climbing systems, and the team placed first at our regional qualifier.'],
      ['What I took from it', 'How to make a case to the people who decide, and how to rebuild a team\'s structure when there isn\'t one. It\'s the same kind of work I do now as Race Director at UBC Baja.']
    ],
    imgs: [] }
];

var PHOTOS = [
  ['assets/album-01-oregon-2026.jpg', 'with the suspension sub-team at Baja SAE Oregon 2026'],
  ['assets/album-02-mochi-test-day.jpg', 'refuelling Mochi, our car, on a test day'],
  ['assets/album-03-tech-inspection.jpg', 'walking the team out to tech inspection'],
  ['assets/album-11-science-world.jpg', 'me and my girlfriend at Science World'],
  ['assets/album-04-grad-bass.jpg', 'playing bass at grad'],
  ['assets/album-05-foo-fighters.jpg', 'with friends at Foo Fighters'],
  ['assets/album-06-farm-truck.jpg', 'helping with a big truck at my buddy\'s farm'],
  ['assets/album-07-iceland.jpg', 'hiking in Iceland'],
  ['assets/album-08-qatar-gp-2021.jpg', 'at the first F1 Qatar Grand Prix, 2021'],
  ['assets/album-09-dubai-baseball.jpg', 'on the mound, playing in Dubai'],
  ['assets/album-10-terry-fox-doha.jpg', 'as Terry Fox for the wax museum in Doha']
];

var DIM = 'color:#DEDEDE;white-space:pre-wrap';
function lsRow(n, text) { return { text: '0' + n + '  ' + text, style: DIM, openN: n }; }
function sect(title, body) {
  return [{ text: '+-- ' + title, style: 'color:#fff;font-weight:700;letter-spacing:.04em;margin-top:10px' },
    { text: body, style: 'color:#DEDEDE;border-left:1px dashed #5A5A5A;padding-left:14px;margin-left:4px;white-space:pre-wrap' }];
}
function job(org, when, role, bullets) {
  var out = [{ text: '+-- ' + org + ' · ' + when, style: 'color:#fff;font-weight:700;letter-spacing:.04em;margin-top:10px' },
    { text: role, style: 'color:#F2F2F2;border-left:1px dashed #5A5A5A;padding-left:14px;margin-left:4px' }];
  bullets.forEach(function (b) { out.push({ text: '· ' + b, style: 'color:#CFCFCF;border-left:1px dashed #5A5A5A;padding-left:28px;text-indent:-12px;margin-left:4px;white-space:pre-wrap' }); });
  return out;
}

var OUT = {
  help: ['commands: ls  open <n>  exp  about  photos  globe  whoami  contact  resume  clear', { text: '(psst — not every command is listed here)', style: 'color:#6A6A6A;font-style:italic' }],
  secret: ['you found the secret list:', '  vroom              take Roxxane for a lap', '  sudo hire keegan   you know what this does', '  coffee             fuel check', '  sax                warm-up scales', '  radio              tune in to CiTR, for real', '  ls -a              show hidden files', '  exit               try it', 'also try hovering over every letter of my name.', { text: '(there might be one or two more. good luck.)', style: 'color:#6A6A6A;font-style:italic' }],
  sax: ['♪ ♫ ♪  tuning up ........ concert Bb', '♫ ♪ ♫  nearly a decade of reps, now moonlighting on bass.', 'the band says hi.'],
  mochi: ['    ____', '  _/__|_\\___    mochi says hi.', "  '-(o)---(o)-'   last seen: covered in mud, happy."],
  ping: ['pong.'],
  hello: ['hey! thanks for stopping by. try "help" to look around.'],
  hi: ['hey! thanks for stopping by. try "help" to look around.'],
  pwd: ['/home/keegan/vancouver'],
  coffee: ['brewing ........ error 418: I\'m a teapot.', 'try the UBC Baja shop instead — the coffee there is a load case of its own.'],
  ls: [lsRow(1, 'Rear Knuckle Design           FEA · in progress'), lsRow(2, 'Electronic Suspension Cover   CAD · 3D printing'), lsRow(3, 'Robot Scoring Arm             FTC robotics'), lsRow(4, 'Robot Climbing System         structural design'), lsRow(5, 'Rundle Robotics Program       leadership'), '> tap open, or type "open <n>"'],
  whoami: ['Keegan Quinn — Integrated Engineering @ UBC', 'Race Director & Suspension Team Member, UBC Baja SAE'],
  contact: [{ text: 'email     ' + EMAIL, style: DIM, href: 'mailto:' + EMAIL }, { text: 'linkedin  linkedin.com/in/keeganquinn07', style: DIM, href: 'https://www.linkedin.com/in/keeganquinn07' }]
};

var JOBS = [
  ['UBC Baja SAE', 'Sept 2025 – Present', 'Race Director & Suspension Team Member · Vancouver', ['Plan and lead vehicle testing and race-day operations, coordinating drivers, pit crew, and technical leads through dynamic events and endurance races against 75+ international collegiate teams at Baja SAE Oregon.', 'Collect and analyze shock potentiometer data during vehicle testing to evaluate suspension travel and performance.', 'Design suspension components in SolidWorks and support fabrication and testing of the off-road race vehicle.', 'Make real-time strategy and safety calls under time pressure, weighing vehicle reliability, driver capability and track conditions.']],
  ['Gran Tierra Energy', 'May – Aug 2026', 'Summer Operator · Rimbey, AB', ['Acquired and analyzed real-time field data through VT SCADA and SAM dynamometer systems to diagnose and optimize plunger-lift gas wells, pumpjacks and ESP wells.', 'Developed a standardized wellsite and facility inspection process, improving consistency of safety checks while reducing operator workload.', 'Served as the link between the Calgary technical team and field personnel, troubleshooting wells, facilities and instrumentation in a sour environment.']],
  ['MNP Community & Sport Centre', 'Jun 2024 – Sept 2025', 'Lifeguard & Swim Instructor · Calgary', ['Supervised pool activities, enforced safety protocols and taught swim lessons to all ages in a safety-critical role.', 'Adapted teaching to different skill levels to build confidence and comfort in the water.']]
];
var ABOUT = [
  ['Who I am', 'I am an Integrated Engineering student at UBC, as well as the Race Director and a Suspension Team Member at UBC Baja. I am a committed problem solver who enjoys tackling large-scale issues and working across disciplines to achieve goals. I have worked on a wide array of projects, drawing on a background in multiple fields, and am looking to keep learning.'],
  ['Five countries · one life', 'As a person, I have always tried my best to prioritise being a well-rounded individual, making sure that I am not only strong in a single metric but rather across a broad scope. It is a value I have picked up and maintained throughout my stops in many different countries, from learning how to play sports competitively in Houston, to learning new languages in Indonesia, all the way to learning how to solve problems in Qatar, and finally how to lead and build from the ground up in Calgary.'],
  ['At UBC', 'Now, here at UBC, I am trying my best to continue that streak. Once I arrived at school, I fell in love with the team at UBC Baja, a group who are so very dedicated as well as kind, where I have expanded my engineering skill set. At CiTR, our campus radio station, I have improved my skills in communicating technical issues to a wide range of audiences, as well as managing large-scale programmes.'],
  ['Beyond', 'Beyond my extracurriculars, I love music, having played saxophone for nearly a decade as well as recently beginning to play bass with a band. I love large programmes and challenges that matter to people, whether the medium is music or a machine.']
];

var IGEN = {
  file: 'ubc_integrated_engineering.html', kicker: 'UBC ENGINEERING · UNDERGRADUATE PROGRAM', title: 'Integrated Engineering',
  intro: 'Integrated Engineering is UBC’s design-focused engineering degree. It builds on core subjects like materials, solid mechanics and fluid mechanics, then lets students shape the rest around their own interests — a good fit for someone who likes working across disciplines.',
  quote: '“Transcend boundaries and prepare to work collaboratively in today’s increasingly cross-functional workplaces.”',
  href: 'https://engineering.ubc.ca/programs/undergraduate/integrated-engineering'
};

/* ---------- helpers ---------- */
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function narrow() { return window.innerWidth < 640; }
var REDUCE = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var GLYPHS = '#%&*+=<>/[]01';

/* ---------- state ---------- */
var S = { done: [], queue: [], chars: 0, closed: true, min: false, pos: null, size: null, drag: null,
  doc: null, docPos: null, front: 'doc', dl: false, egg: false, hot: {}, carAt: 0, pi: 0 };
var rot = -1.9, gHover = false, gDrag = false, gX = 0;

/* ---------- name glitch ---------- */
var nameEl = $('name'), letters = [];
'KEEGAN'.split('').forEach(function (ch, i) {
  var sp = document.createElement('span');
  sp.setAttribute('aria-hidden', 'true'); sp.textContent = ch; sp.dataset.ch = ch;
  sp.addEventListener('mouseenter', function () { letterHit(i); });
  sp.addEventListener('touchstart', function () { letterHit(i); }, { passive: true });
  nameEl.appendChild(sp); letters.push(sp);
});
function letterHit(i) {
  var now = Date.now(); S.hot[i] = now;
  var all = [0, 1, 2, 3, 4, 5].every(function (k) { return S.hot[k] && now - S.hot[k] < 3000; });
  if (all && !S.egg) {
    S.egg = true; openTerm(); flush();
    S.queue = [{ text: '* you found a secret *', style: 'color:#fff;font-weight:700' }, { text: 'type "secret" to see what else is hiding in here.', style: 'color:#DEDEDE' }];
  }
}

/* ---------- terminal ---------- */
var term = $('term'), log = $('log'), cmd = $('cmd'), dock = $('dock');
['help', 'ls', 'exp', 'about', 'photos', 'globe', 'resume', 'contact', 'clear'].forEach(function (c) {
  var b = document.createElement('button'); b.className = 'chip'; b.textContent = '> ' + c;
  b.addEventListener('click', function () { run(c); }); $('chips').appendChild(b);
});

function flush() { S.done = S.done.concat(S.queue).slice(-60); S.queue = []; S.chars = 0; }
function say(lines, echo) {
  flush();
  if (echo != null) S.done.push({ text: '~ $ ' + echo, style: 'color:#F2F2F2' });
  S.done = S.done.slice(-60);
  S.queue = lines.map(function (x) { return typeof x === 'string' ? { text: x, style: DIM } : x; });
}
function openTerm() { S.closed = false; S.min = false; applyTerm(); }

function run(raw) {
  raw = (raw || '').trim().toLowerCase();
  var parts = raw.split(/\s+/), key = parts[0];
  openTerm(); S.dl = false;
  if (!raw) return;
  if (key === 'clear') { S.done = []; S.queue = []; S.chars = 0; renderLog(true); return; }
  if (key === 'photos' || key === 'album') { openDoc('album'); return say(['mounting photos/ ........ ' + PHOTOS.length + ' images', '> opened photos/ in a new window'], raw); }
  if (key === 'globe' || key === 'whereami') { openDoc('globe'); return say(['locating ........ 7 places found', '> opened whereami.ascii in a new window'], raw); }
  if (key === 'vroom' || key === 'baja') { S.carAt = Date.now(); return say(['starting engine ........ ok', 'Roxxane is on track — UBC Baja SAE'], raw); }
  if (raw === 'sudo hire keegan' || raw === 'sudo hire me') return say(['[sudo] password for recruiter: ********', 'access granted.', 'drafting offer letter ............ done', { text: 'just kidding — but let\'s talk: ' + EMAIL, style: 'color:#fff;font-weight:700;white-space:pre-wrap', href: 'mailto:' + EMAIL }], raw);
  if (key === 'sudo') return say(['nice try. you need to say what you want: sudo hire keegan'], raw);
  if (raw === 'radio off' || raw === 'radio stop' || key === 'stop') { radioOff(); return say(['radio off. thanks for listening.'], raw); }
  if (key === 'radio' || key === 'citr') { radioOn(); return say(['tuning ........ 101.9 FM', 'you\'re listening to CiTR, UBC campus radio — live.', 'where I practise explaining technical things to people who did not ask.', { text: '♪ streaming now', style: 'color:#fff;font-weight:700', act: 'radio off', btn: 'stop ■' }, { text: 'more at citr.ca ↗', style: 'color:#A8A8A8', href: 'https://www.citr.ca/' }], raw); }
  if (raw === 'ls -a' || raw === 'ls -la') return say(['.  ..  .roxxane_build_notes  .mochi_mud_samples  .sax_reeds  .secret', { text: 'psst: type "secret"', style: 'color:#6A6A6A;font-style:italic' }], raw);
  if (raw.indexOf('rm ') === 0) return say(['rm: permission denied.', 'nothing gets deleted here. the knuckle took too long to design.'], raw);
  if (key === 'exit' || key === 'quit') { say(['logout', 'see you around.'], raw); setTimeout(function () { S.closed = true; applyTerm(); }, 1400); return; }
  if (key === 'date') return say([new Date().toDateString().toLowerCase() + ' — a good day to hire an engineer.'], raw);
  if (key === 'cat' && parts[1] === '.secret') return say(OUT.secret, raw);
  if (key === 'cd') return say(['you can\'t leave. the terminal is too comfy.'], raw);
  if (key === 'about') { openDoc('about'); return say(['reading about_me.txt ........ done', '> opened about_me.txt in a new window'], raw); }
  if (key === 'exp' || key === 'experience') { openDoc('exp'); return say(['reading experience.txt ........ ' + JOBS.length + ' entries', '> opened experience.txt in a new window'], raw); }
  if (key === 'resume') { openDoc('resume'); S.dl = true; return say(['fetching resume.pdf ........ done', '> opened keegan_quinn_resume.pdf in a new window'], raw); }
  if (key === 'open') {
    var n = parseInt(parts[1], 10);
    if (n >= 1 && n <= PROJ.length) { openDoc(n - 1); var p = PROJ[n - 1]; return say(['opening 0' + n + ' ...', p.name + ' — ' + p.tags, '> opened ' + docFile(n - 1) + ' in a new window'], raw); }
    return say(['usage: open <1-' + PROJ.length + '>'], raw);
  }
  say(OUT[key] || ['command not found: ' + key + ' — try "help"'], raw);
}

cmd.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var v = cmd.value; cmd.value = ''; run(v); } });

var lastSig = '';
function lineHTML(l) {
  var t = esc(l.text);
  if (l.href) t = '<a href="' + esc(l.href) + '" target="_blank" rel="noopener" style="color:inherit">' + t + '</a>';
  if (l.act) t += '<button class="obtn" data-act="' + esc(l.act) + '">' + esc(l.btn) + '</button>';
  if (l.openN) t += '<button class="obtn" data-open="' + l.openN + '" aria-label="Open project 0' + l.openN + '">open ↗</button>';
  return '<div style="' + esc(l.style || '') + '">' + t + '</div>';
}
function renderLog(force) {
  var carOn = S.carAt && Date.now() - S.carAt < 3600;
  var sig = S.done.length + ':' + S.chars + ':' + S.queue.length + ':' + S.dl + ':' + (carOn ? Date.now() : 0);
  if (!force && sig === lastSig) return;
  var atBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 40;
  var moved = sig.split(':').slice(0, 4).join(':') !== lastSig.split(':').slice(0, 4).join(':');
  lastSig = sig;
  var h = S.done.map(lineHTML).join('');
  if (S.queue.length) { var q = S.queue[0]; h += '<div style="' + esc(q.style || '') + '">' + esc(q.text.slice(0, S.chars)) + '▌</div>'; }
  if (carOn) {
    var span = narrow() ? 18 : 44, off = new Array(Math.floor(Math.min(1, (Date.now() - S.carAt) / 3200) * span) + 1).join(' ');
    var cs = 'color:#fff;white-space:pre;line-height:1.2';
    h += '<div style="' + cs + '">' + off + '    ____</div><div style="' + cs + '">' + off + '  _/__|_\\___</div><div style="' + cs + '">' + esc(off.slice(3) + "~~ '-(o)---(o)-'") + '</div>';
  }
  if (S.dl) h += '<a class="chip" href="' + RESUME + '" download="Keegan_Quinn_Resume.pdf" style="align-self:flex-start;margin-top:6px;color:#F2F2F2;border-color:#8A8A8A">↓ download resume.pdf</a>';
  log.innerHTML = h;
  if (moved || atBottom) log.scrollTop = log.scrollHeight;
}
log.addEventListener('click', function (e) {
  var b = e.target.closest('[data-open]'); if (b) return run('open ' + b.dataset.open);
  var a = e.target.closest('[data-act]'); if (a) run(a.dataset.act);
});

/* CiTR live radio */
var STREAMS = ['https://live.citr.ca/live.mp3', 'https://live.citr.ca/stream.mp3'];
var radioAudio = null, radioOnAir = false;
function radioOn() {
  if (!radioAudio) {
    radioAudio = new Audio(); radioAudio.preload = 'none'; radioAudio.dataset.i = 0;
    radioAudio.addEventListener('error', function () {
      if (!radioOnAir) return;
      var i = +radioAudio.dataset.i + 1;
      if (i < STREAMS.length) { radioAudio.dataset.i = i; radioAudio.src = STREAMS[i]; radioAudio.play().catch(function () {}); }
      else { radioOnAir = false; applyTerm(); say(['the stream isn\'t answering right now — try citr.ca']); }
    });
  }
  radioOnAir = true; radioAudio.dataset.i = 0; radioAudio.src = STREAMS[0];
  radioAudio.play().catch(function (err) {
    if (!radioOnAir) return;
    radioOnAir = false; applyTerm();
    say([err && err.name === 'NotAllowedError' ? 'your browser blocked the audio — tap "> radio" to try again.' : 'the stream isn\'t answering right now — try citr.ca']);
  });
  applyTerm();
}
function radioOff() { radioOnAir = false; if (radioAudio) { radioAudio.pause(); radioAudio.removeAttribute('src'); radioAudio.load(); } applyTerm(); }

function applyTerm() {
  term.hidden = S.closed; dock.hidden = !S.closed;
  term.classList.toggle('min', S.min);
  $('minBtn').textContent = S.min ? '□' : '–';
  $('minBtn').setAttribute('aria-label', S.min ? 'Restore terminal' : 'Minimize terminal');
  term.style.zIndex = S.front === 'term' ? 13 : 10;
  if (!narrow()) {
    if (S.pos) { term.style.left = S.pos.x + 'px'; term.style.top = S.pos.y + 'px'; term.style.right = 'auto'; term.style.bottom = 'auto'; }
    if (S.size) { term.style.width = S.size.w + 'px'; term.style.height = S.min ? '' : S.size.h + 'px'; }
  } else { term.style.left = term.style.top = term.style.right = term.style.bottom = term.style.width = term.style.height = ''; }
  var st = typeof S.doc === 'number' ? 'viewing 0' + (S.doc + 1) : 'idle';
  $('status').textContent = st + (radioOnAir ? ' · ♪ CiTR live' : '');
}
$('minBtn').addEventListener('click', function () { S.min = !S.min; applyTerm(); });
$('closeBtn').addEventListener('click', function () { S.closed = true; applyTerm(); });
document.addEventListener('click', function (e) {
  var r = e.target.closest('[data-run]'); if (r) return run(r.dataset.run);
  if (e.target.closest('[data-open-term]')) { openTerm(); cmd.focus({ preventScroll: true }); return; }
  var inf = e.target.closest('[data-info]'); if (inf) openDoc(inf.dataset.info);
});
term.addEventListener('mousedown', function () { if (S.front !== 'term') { S.front = 'term'; applyTerm(); applyDocZ(); } });

/* drag + resize (mouse / pen) */
function startDrag(e, mode, el) {
  if (narrow() || e.button !== 0 || e.target.closest('button')) return;
  var b = el.getBoundingClientRect();
  S.drag = { mode: mode, dx: e.clientX - b.left, dy: e.clientY - b.top, sx: e.clientX, sy: e.clientY, w0: b.width, h0: b.height };
  if (mode === 'resize') { S.pos = { x: b.left, y: b.top }; S.size = { w: b.width, h: b.height }; }
  if (mode === 'docmove') { S.docPos = { x: b.left, y: b.top }; }
  e.preventDefault();
}
$('termBar').addEventListener('mousedown', function (e) { startDrag(e, 'move', term); });
$('grip').addEventListener('mousedown', function (e) { startDrag(e, 'resize', term); });
$('docBar').addEventListener('mousedown', function (e) { startDrag(e, 'docmove', docEl); });
document.addEventListener('mousemove', function (e) {
  var d = S.drag; if (!d) return;
  if (d.mode === 'resize') {
    S.size = { w: Math.max(320, Math.min(window.innerWidth - S.pos.x - 8, d.w0 + e.clientX - d.sx)), h: Math.max(300, d.h0 + e.clientY - d.sy) };
    applyTerm();
  } else if (d.mode === 'docmove') {
    S.docPos = { x: Math.max(0, e.clientX - d.dx), y: Math.max(0, e.clientY - d.dy) }; applyDocPos();
  } else {
    S.pos = { x: Math.max(0, e.clientX - d.dx), y: Math.max(0, e.clientY - d.dy) }; applyTerm();
  }
});
document.addEventListener('mouseup', function () { S.drag = null; });

/* ---------- document window ---------- */
var docEl = $('doc'), docBody = $('docBody');
function docFile(i) { return '0' + (i + 1) + '_' + PROJ[i].name.toLowerCase().replace(/ /g, '-') + '.doc'; }
function openDoc(key) {
  var wasHidden = docEl.hidden;
  S.doc = key; S.front = 'doc';
  if (wasHidden) { docEl.classList.remove('win'); void docEl.offsetWidth; docEl.classList.add('win'); }
  renderDoc(); applyTerm();
}
function closeDoc() { S.doc = null; docEl.hidden = true; applyTerm(); }
$('docClose').addEventListener('click', closeDoc);
docEl.addEventListener('mousedown', function () { if (S.front !== 'doc') { S.front = 'doc'; applyTerm(); applyDocZ(); } });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !docEl.hidden) closeDoc(); });
function applyDocZ() { docEl.style.zIndex = S.front === 'term' ? 10 : 12; }
function applyDocPos() {
  if (S.docPos && !narrow()) { docEl.style.left = S.docPos.x + 'px'; docEl.style.top = S.docPos.y + 'px'; docEl.style.transform = 'none'; }
  else { docEl.style.left = docEl.style.top = docEl.style.transform = ''; }
}
function renderDoc() {
  var k = S.doc, h = '', file = '';
  docEl.className = 'doc' + (docEl.classList.contains('win') ? ' win' : '') + (k === 'resume' ? ' wide' : k === 'globe' ? ' mid' : k === 'album' ? ' album' : '');
  if (typeof k === 'number') {
    var p = PROJ[k]; file = docFile(k);
    h = '<div class="kicker mono">PROJECT 0' + (k + 1) + ' · ' + esc(p.tags.toUpperCase()) + (p.status ? ' <span class="pill">● ' + esc(p.status.toUpperCase()) + '</span>' : '') + '</div><h2 class="dtitle">' + esc(p.name) + '</h2><p class="dtext lead2">' + esc(p.summary) + '</p>' +
      '<dl class="stats mono">' + p.stats.map(function (st) { return '<div><dt>' + esc(st[0]) + '</dt><dd>' + esc(st[1]) + '</dd></div>'; }).join('') + '</dl>';
    if (p.imgs.length) h += '<div class="shots">' + p.imgs.map(function (im, j) {
      var src = typeof im === 'string' ? im : im[0], cap = typeof im === 'string' ? '' : im[1];
      return '<figure><a href="' + src + '" target="_blank" rel="noopener"><img src="' + src + '" alt="' + esc(cap || p.name + ', photo ' + (j + 1)) + '" loading="lazy"></a>' + (cap ? '<figcaption class="mono">' + esc(cap) + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div>';
    h += p.sections.map(function (sc) { return '<section class="tsec"><div class="thead mono">+-- ' + esc(sc[0].toUpperCase()) + '</div><p class="dtext">' + esc(sc[1]) + '</p></section>'; }).join('');
    h += '<div class="foot mono" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px"><span>— Keegan Quinn · <a href="mailto:' + EMAIL + '" style="color:inherit">' + EMAIL + '</a></span>' +
      (k < PROJ.length - 1 ? '<button class="inl" data-run="open ' + (k + 2) + '">next project →</button>' : '<button class="inl" data-run="open 1">back to project 01 →</button>') + '</div>';
  } else if (k === 'igen') {
    file = IGEN.file;
    h = '<div class="kicker mono">' + IGEN.kicker + '</div><h2 class="dtitle">' + IGEN.title + '</h2><p class="dtext">' + esc(IGEN.intro) + '</p><p class="quote">' + esc(IGEN.quote) + '</p>' +
      '<a class="lk mono" href="' + IGEN.href + '" target="_blank" rel="noopener noreferrer" style="align-self:flex-start;font-size:14px">read more on engineering.ubc.ca →</a><div class="foot mono">— quoted from UBC Engineering, engineering.ubc.ca</div>';
  } else if (k === 'globe') {
    file = 'whereami.ascii';
    h = '<div class="kicker mono">FIVE COUNTRIES · ONE LIFE</div><h2 class="dtitle">Where I\'ve lived</h2>' +
      '<div style="display:flex;justify-content:center;padding:8px 0"><div class="globe mono" id="globe" role="img" aria-label="ASCII globe marking Canmore, Lagos, Houston, Jakarta, Doha, Calgary and Vancouver"><pre class="o" aria-hidden="true"></pre><pre class="l" aria-hidden="true"></pre><pre class="m" aria-hidden="true"></pre></div></div>' +
      '<div class="mono" style="font-size:13px;line-height:1.7;color:#3A3A38;text-align:center">canmore → lagos → houston → jakarta → doha → calgary → vancouver</div><div class="foot mono">— drag to spin · hover to pause</div>';
  } else if (k === 'album') {
    file = 'photos/';
    h = '<div class="kicker mono" style="display:flex;justify-content:space-between"><span>PHOTO ALBUM</span><span id="pCount"></span></div>' +
      '<div class="print"><div class="photo" id="pFrame"><img id="pImg" alt=""></div><div class="cap"><button class="dbtn boxed" id="pPrev" aria-label="Previous photo">‹</button><div class="mono" id="pCap"></div><button class="dbtn boxed" id="pNext" aria-label="Next photo">›</button></div></div>' +
      '<div class="thumbs lscroll" id="pThumbs">' + PHOTOS.map(function (ph, i) { return '<button data-pi="' + i + '" aria-label="Photo ' + (i + 1) + ': ' + esc(ph[1]) + '"><img src="' + ph[0] + '" alt="" loading="lazy"></button>'; }).join('') + '</div>';
  } else if (k === 'about') {
    file = 'about_me.txt';
    h = '<div class="kicker mono">ABOUT ME</div><h2 class="dtitle">Keegan Quinn</h2>' +
      ABOUT.map(function (a) { return '<section class="tsec"><div class="thead mono">+-- ' + esc(a[0].toUpperCase()) + '</div><p class="dtext">' + esc(a[1]) + '</p>' +
        (a[0] === 'At UBC' ? '<a class="tlink mono" href="https://www.citr.ca/" target="_blank" rel="noopener">CiTR 101.9 FM · citr.ca ↗</a>' : '') + '</section>'; }).join('') +
      '<div class="foot mono">— try "radio" in the terminal to tune in to CiTR live</div>';
  } else if (k === 'exp') {
    file = 'experience.txt';
    h = '<div class="kicker mono">EXPERIENCE</div><h2 class="dtitle">Where I\'ve worked</h2>' +
      JOBS.map(function (j) { return '<section class="tsec"><div class="thead mono"><span>+-- ' + esc(j[0].toUpperCase()) + '</span><span class="twhen">' + esc(j[1]) + '</span></div><div class="trole">' + esc(j[2]) + '</div><ul class="tlist">' +
        j[3].map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></section>'; }).join('') +
      '<button class="lk mono" data-run="resume" style="align-self:flex-start;font-size:14px">open full resume →</button>';
  } else if (k === 'resume') {
    file = 'keegan_quinn_resume.pdf';
    h = $('resumeTpl').innerHTML;
  }
  $('docFile').textContent = file;
  docBody.innerHTML = h; docBody.scrollTop = 0;
  docEl.hidden = false; applyDocZ(); applyDocPos();
  if (k === 'album') wireAlbum();
  if (k === 'globe') wireGlobe();
}

/* album */
function showPhoto() {
  var n = PHOTOS.length, i = ((S.pi % n) + n) % n; S.pi = i;
  $('pImg').src = PHOTOS[i][0]; $('pImg').alt = PHOTOS[i][1]; $('pCap').textContent = PHOTOS[i][1];
  $('pCount').textContent = (i < 9 ? '0' : '') + (i + 1) + ' / ' + (n < 10 ? '0' : '') + n;
  [].forEach.call($('pThumbs').children, function (b, k) { b.classList.toggle('on', k === i); if (k === i) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
}
function wireAlbum() {
  $('pPrev').onclick = function () { S.pi--; showPhoto(); };
  $('pNext').onclick = function () { S.pi++; showPhoto(); };
  $('pThumbs').onclick = function (e) { var b = e.target.closest('[data-pi]'); if (b) { S.pi = +b.dataset.pi; showPhoto(); } };
  var sx = null, f = $('pFrame');
  f.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  f.addEventListener('touchend', function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (dx < -40) S.pi++; else if (dx > 40) S.pi--; sx = null; showPhoto(); });
  showPhoto();
}
document.addEventListener('keydown', function (e) {
  if (S.doc !== 'album' || docEl.hidden || document.activeElement === cmd) return;
  if (e.key === 'ArrowRight') { S.pi++; showPhoto(); } else if (e.key === 'ArrowLeft') { S.pi--; showPhoto(); }
});

/* globe */
var LAND = (function () { var b = atob('AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABf+Af/gAAAAAAAAAAAAAAAAAAAAAAA///////AAAABgAADgAAAAAAAAAAACd//f///4AB/AAAAAB8AAAAAAAAAAB1D34////4AAYAAAEAAPwAAAAAAAAAAfi/wAf//wAAAAADgAf/4AHIAAAAAAH8338AP//wAAAAAMBD///+DAAAgDwADfy3/wP//gAAA4AMH///////gAAf////7934H/+AAAP/gA//////////8P//////h+H/gAAAf/7///////////s///////n8D8A+AA+/////////////Cf/////4w8D4AAAH5/////////////Af/////gHgB4AAAP5///////////P4AHoH///gH0AAAAAH4//////////2MAADAB///4H+AAAAGDx/////////8A8AAAAA////v/gAAAPDv/////////wB4AAAABf///v/wAAAbv///////////AwAAAAAP/////wAAAH////////////AAAAAAAH////+cAAAD///////////9AAAAAAAD////8MAAAB///////////9AAAAAAAD////+AAAAB//7ff//////5AAAAAAAD////gAAAAf5vwPP//////jgAAAAAAD////gAAAAfi///v/////+CAAAAAAAD///+AAAAAfCLf/n/////MCAAAAAAAB///8AAAAAOfRP///////mOAAAAAAAB///8AAAAAH/AD///////G8AAAAAAAAf//wAAAAAf/iB///////hgAAAAAAAAP//wAAAAAf//////////gAAAAAAAAAP/gwAAAAA/////f/////gAAAAAAAAAF/AQAAAAB///+/v/////AAAAAAAAAAC+AQAAAAD/////2/////gAAAAAAAAAAeAwAAAAD////f/D///8gAAAAAAAAAAfGGAAAAH////v/B/z/wAAAAAAAgAAAPsFwAAAD////v+A/h+gAAAAAAAAAAAD8AAAAAD////n8AeB/AgAAAAAAAAAAAfAAAAAH////3wAcAfggAAAAAAAAAAAHgAAAAH////+AAcAfgwAAAAAAAAAAABD6AAAD////9wAMATAYAAAAAAAAAAAA//AAAB/////gAOAQAYAAAAAAAAAAAAH/gAAA/////gACAIAYAAAAAAAAAAAAH/8AAAfP///AAAAsHAAAAAAAAAAAAAH/+AAAAB///AAAA8OAAAAAAAAAAAAAP/+AAAAD//8AAAAc+yAAAAAAAAAAAAf//gAAAD//4AAAAMfhgAAAAAAAAAAAP//8AAAB//wAAAAGdi+AAAAAAAAAAAf///AAAA//wAAAACAwPkAAAAAAAAAAP///gAAA//wAAAAB4AHwAAAAAAAAAAP///AAAA//wAAAAABoDYIAAAAAAAAAH///AAAAf/wAAAAAAAAAAAAAAAAAAAH//+AAAA//4gAAAAABxAAAAAAAAAAAD//+AAAA//xgAAAAAPxgAAAAAAAAAAA//+AAAA//zgAAAAAf/gABAAAAAAAAAf/8AAAA//DgAAAAA//wAAAAAAAAAAAf/8AAAAf/DAAAAAD//4CAAAAAAAAAAf/4AAAAf/DAAAAAH//8AAAAAAAAAAAf/AAAAAf+DAAAAAH//8AAAAAAAAAAA//AAAAAf+AAAAAAH//+AAAAAAAAAAA//AAAAAP8AAAAAAH//+AAAAAAAAAAA/+AAAAAH4AAAAAAH//+AAAAAAAAAAA/8AAAAAHwAAAAAAD4f8AAAAAAAAAAA/4AAAAAAAAAAAAADAP8AAAAAAAAAAB/wAAAAAAAAAAAAAAAD4AEAAAAAAAAB/AAAAAAAAAAAAAAAABAAGAAAAAAAAB+AAAAAAAAAAAAAAAAAwAMAAAAAAAAB8AAAAAAAAAAAAAAAAAQAYAAAAAAAAB4AAAAAAAAAAAAAAAAAAAwAAAAAAAAD4AAAAAAAAAAAAAAAAAAAgAAAAAAAAD4AAAAAAAAAACAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAA/AB/////gAAAAAAAAAAAsAAAAAAADv/+H//////gAAAAAAAAAB+AAAAP/////8////////gAAAAAAP+B/AAAD///////////////gAABf/////8AAAH//////////////+AAB///////gAAH///////////////8AAM//////8ABw////////////////+AAAf///////Hz////////////////4AAAf//////////////////////////A//////////////////////////////////////////////////////////////////////////////////////////'), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; })();
function isLand(lat, lon) {
  var x = Math.floor(((lon * 180 / Math.PI) + 180) / 2), y = Math.floor((90 - lat * 180 / Math.PI) / 2);
  x = ((x % 180) + 180) % 180; if (y < 0) y = 0; if (y > 89) y = 89;
  var i = y * 180 + x; return (LAND[i >> 3] >> (7 - (i & 7))) & 1;
}
var PLACES = [['canmore', 51.09, -115.36], ['lagos', 6.52, 3.38], ['houston', 29.76, -95.37], ['jakarta', -6.2, 106.85], ['doha', 25.29, 51.53], ['calgary', 51.05, -114.07], ['vancouver', 49.28, -123.12]];
var LRAMP = '.:-=+*%#';
function buildGlobe(rt) {
  var cols = 56, rows = 33, tilt = 0.35, ct = Math.cos(tilt), st = Math.sin(tilt), cr = Math.cos(rt), sr = Math.sin(rt);
  var O = [], L = [], M = [], r, c;
  for (r = 0; r < rows; r++) { O.push(new Array(cols).fill(' ')); L.push(new Array(cols).fill(' ')); M.push(new Array(cols).fill(' ')); }
  for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) {
    var nx = (c + 0.5) / cols * 2 - 1, ny = 1 - (r + 0.5) / rows * 2, d = nx * nx + ny * ny;
    if (d > 1) continue;
    var z = Math.sqrt(1 - d), y1 = ny * ct + z * st, z1 = -ny * st + z * ct;
    var x2 = nx * cr + z1 * sr, z2 = -nx * sr + z1 * cr;
    var lat = Math.asin(Math.max(-1, Math.min(1, y1))), lon = Math.atan2(x2, z2);
    var shade = Math.max(0, -0.45 * nx + 0.5 * ny + 0.74 * z);
    if (isLand(lat, lon)) L[r][c] = LRAMP[Math.min(LRAMP.length - 1, Math.floor((0.3 + shade * 0.7) * LRAMP.length))];
    else if (d > 0.9 || (shade > 0.4 && r % 2 === 0 && (c + r) % 4 === 0)) O[r][c] = '.';
  }
  function proj(la, lo) {
    var x = Math.cos(la) * Math.sin(lo), y = Math.sin(la), zz = Math.cos(la) * Math.cos(lo);
    var x1 = x * cr - zz * sr, zr = x * sr + zz * cr, py = y * ct - zr * st, pz = y * st + zr * ct;
    return { c: Math.floor((x1 + 1) / 2 * cols), r: Math.floor((1 - py) / 2 * rows), z: pz };
  }
  function put(p, ch) { if (p.r >= 0 && p.r < rows && p.c >= 0 && p.c < cols) { M[p.r][p.c] = ch; L[p.r][p.c] = ' '; O[p.r][p.c] = ' '; } }
  var rad = Math.PI / 180;
  PLACES.forEach(function (pl) {
    var p = proj(pl[1] * rad, pl[2] * rad);
    if (p.z <= 0.05) return;
    put(p, '@');
    if (p.z > 0.25 && pl[0] !== 'vancouver' && pl[0] !== 'canmore') { var lb = ' ' + pl[0]; for (var i = 0; i < lb.length; i++) put({ r: p.r, c: p.c + 1 + i }, lb[i]); }
  });
  var j = function (g) { return g.map(function (row) { return row.join(''); }).join('\n'); };
  return [j(O), j(L), j(M)];
}
function drawGlobe() { var g = $('globe'); if (!g) return; var a = buildGlobe(rot); g.children[0].textContent = a[0]; g.children[1].textContent = a[1]; g.children[2].textContent = a[2]; }
function wireGlobe() {
  var g = $('globe');
  g.addEventListener('mouseenter', function () { gHover = true; });
  g.addEventListener('mouseleave', function () { gHover = false; gDrag = false; });
  g.addEventListener('mousedown', function (e) { gDrag = true; gX = e.clientX; e.preventDefault(); });
  g.addEventListener('mousemove', function (e) { if (gDrag) { rot += (e.clientX - gX) * 0.012; gX = e.clientX; drawGlobe(); } });
  g.addEventListener('mouseup', function () { gDrag = false; });
  g.addEventListener('touchstart', function (e) { gDrag = true; gX = e.touches[0].clientX; }, { passive: true });
  g.addEventListener('touchmove', function (e) { if (gDrag) { rot += (e.touches[0].clientX - gX) * 0.012; gX = e.touches[0].clientX; drawGlobe(); } }, { passive: true });
  g.addEventListener('touchend', function () { gDrag = false; });
  drawGlobe();
}

/* ---------- main loop ---------- */
S.queue = [{ text: 'portfolio v2.0 ready.', style: 'color:#A8A8A8' }, { text: 'click a project, or type "help".', style: 'color:#A8A8A8' }];
setInterval(function () {
  var now = Date.now();
  letters.forEach(function (sp, i) { var live = now - (S.hot[i] || 0) < 450; sp.textContent = live ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : sp.dataset.ch; });
  if (S.queue.length) {
    var hd = S.queue[0], c = S.chars + Math.max(4, Math.ceil(hd.text.length / 6));
    if (c >= hd.text.length) { S.done.push(hd); S.done = S.done.slice(-60); S.queue.shift(); S.chars = 0; } else S.chars = c;
  }
  if (!S.closed) renderLog();
  if (S.doc === 'globe' && !docEl.hidden && !gHover && !gDrag && !REDUCE) { rot += 0.006; drawGlobe(); }
}, 30);
window.addEventListener('resize', function () { applyTerm(); applyDocPos(); });
applyTerm();
})();
