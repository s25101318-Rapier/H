/* ==========================================================
   PORTFOLIO STYLES  -  edit the colors/fonts in :root first
   ========================================================== */
:root {
  --bg: #E9EEF5;          /* page background */
  --surface: #F8FAFD;     /* cards */
  --ink: #14213D;         /* main text */
  --muted: #5A6784;       /* secondary text */
  --accent: #2F4BFF;      /* main color (links, buttons) */
  --sun: #FFD23F;         /* highlight color */
  --mint: #7BD5B0;        /* extra color */
  --line: #C9D2E3;        /* borders */
  --font-display: "Bricolage Grotesque", "Helvetica Neue", Arial, sans-serif;
  --font-body: "DM Sans", "Helvetica Neue", Arial, sans-serif;
  --radius: 18px;
  --max: 1120px;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: var(--font-body);
  background: var(--bg);
  color: var(--ink);
  line-height: 1.65;
  font-size: 1.05rem;
  overflow-x: hidden;
  animation: pageIn .5s ease both;
}
body.leaving { animation: pageOut .25s ease forwards; }
@keyframes pageIn  { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@keyframes pageOut { to { opacity: 0; transform: translateY(-8px); } }

img { max-width: 100%; display: block; }
a { color: inherit; text-decoration: none; }
ul { list-style: none; }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; border-radius: 6px; }

h1, h2, h3 { font-family: var(--font-display); line-height: 1.05; letter-spacing: -0.02em; }
h1 { font-size: clamp(3rem, 9vw, 7rem); font-weight: 800; }
h2 { font-size: clamp(2rem, 5vw, 3.2rem); font-weight: 700; margin-bottom: 1rem; }
h3 { font-size: 1.35rem; font-weight: 700; }
p { max-width: 62ch; }

.container { width: min(var(--max), 90%); margin-inline: auto; }
.section { padding: 5rem 0; }

/* ---------- Header / Nav ---------- */
.site-header {
  position: sticky; top: 0; z-index: 50;
  background: rgba(233, 238, 245, .85);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}
.nav { display: flex; align-items: center; justify-content: space-between; height: 72px; }
.logo { font-family: var(--font-display); font-weight: 800; font-size: 1.5rem; letter-spacing: -0.03em; }
.logo span { color: var(--accent); display: inline-block; transition: transform .4s cubic-bezier(.3,1.8,.5,1); }
.logo:hover span { transform: scale(1.8) translateY(-2px); }

.nav-links { display: flex; gap: 2rem; }
.nav-links a { position: relative; font-weight: 500; padding: .25rem 0; }
.nav-links a::after {
  content: ""; position: absolute; left: 0; bottom: -2px; height: 3px; width: 100%;
  background: var(--accent); border-radius: 3px;
  transform: scaleX(0); transform-origin: right; transition: transform .35s ease;
}
.nav-links a:hover::after, .nav-links a.active::after { transform: scaleX(1); transform-origin: left; }
.nav-links a.active { color: var(--accent); }

.menu-btn { display: none; background: none; border: 0; cursor: pointer; width: 44px; height: 44px; }
.menu-btn span { display: block; height: 3px; width: 26px; margin: 5px auto; background: var(--ink); border-radius: 3px; transition: transform .3s, opacity .3s; }
.menu-btn.open span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
.menu-btn.open span:nth-child(2) { opacity: 0; }
.menu-btn.open span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

/* ---------- Buttons ---------- */
.btn {
  position: relative; overflow: hidden; isolation: isolate;
  display: inline-block; padding: .85rem 1.7rem; border-radius: 999px;
  font-weight: 700; font-family: var(--font-body); font-size: 1rem; cursor: pointer;
  border: 2px solid var(--ink); background: var(--ink); color: var(--bg);
  transition: color .35s ease, transform .2s ease;
}
.btn::before {
  content: ""; position: absolute; inset: 0; z-index: -1;
  background: var(--accent); transform: translateY(101%); transition: transform .35s ease;
}
.btn:hover::before { transform: translateY(0); }
.btn:hover { color: #fff; border-color: var(--accent); }
.btn:active { transform: scale(.96); }
.btn.ghost { background: transparent; color: var(--ink); }
.btn.ghost:hover { color: #fff; }
.btn-row { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 2rem; }

/* ---------- Hero ---------- */
.hero { position: relative; min-height: calc(100vh - 72px); display: flex; align-items: center; overflow: hidden; }
.hero .container { position: relative; z-index: 2; }
.hero-hello { font-size: 1.2rem; color: var(--muted); margin-bottom: 1rem; }
.hero h1 .word { display: inline-block; white-space: nowrap; }
.hero h1 .char {
  display: inline-block; cursor: default;
  transition: transform .35s cubic-bezier(.3,1.8,.5,1), color .2s;
}
.hero h1 .char:hover { transform: translateY(-.14em) rotate(-8deg) scale(1.12); color: var(--accent); }
.hero-sub { font-size: 1.3rem; margin-top: 1.5rem; max-width: 40ch; }
.hero-sub strong { background: linear-gradient(transparent 60%, var(--sun) 60%); }

/* floating shapes that follow the mouse */
.shape { position: absolute; z-index: 1; border-radius: 50%; transition: transform .25s ease-out; will-change: transform; }
.shape.s1 { width: 340px; height: 340px; background: var(--sun); right: 6%; top: 14%; }
.shape.s2 { width: 170px; height: 170px; background: var(--accent); right: 24%; bottom: 10%; }
.shape.s3 { width: 90px; height: 90px; background: var(--mint); right: 4%; bottom: 24%; border-radius: 28% 72% 60% 40%; animation: wobble 6s ease-in-out infinite; }
@keyframes wobble { 50% { border-radius: 70% 30% 40% 60%; } }

/* skills marquee */
.marquee { overflow: hidden; border-block: 2px solid var(--ink); background: var(--sun); padding: .8rem 0; }
.marquee-track { display: flex; width: max-content; gap: 3rem; animation: scroll 24s linear infinite; font-family: var(--font-display); font-weight: 700; font-size: 1.4rem; }
.marquee:hover .marquee-track { animation-play-state: paused; }
@keyframes scroll { to { transform: translateX(-50%); } }

/* ---------- Page title ---------- */
.page-head { padding: 5rem 0 2rem; }
.page-head p { color: var(--muted); font-size: 1.2rem; margin-top: .5rem; }

/* ---------- Home: featured + CTA ---------- */
.grid { display: grid; gap: 1.5rem; }
.grid.cols-3 { grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); }
.cta-band { background: var(--ink); color: var(--bg); border-radius: 32px; padding: 4rem; text-align: center; }
.cta-band p { margin: 1rem auto 0; color: #B9C4DD; }
.cta-band .btn { background: var(--sun); color: var(--ink); border-color: var(--sun); margin-top: 2rem; }
.cta-band .btn::before { background: #fff; }
.cta-band .btn:hover { color: var(--ink); border-color: #fff; }

/* ---------- Cards ---------- */
.card {
  background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius);
  overflow: hidden; display: flex; flex-direction: column;
  transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform .15s ease-out, box-shadow .3s ease, border-color .3s;
}
.card:hover { box-shadow: 0 24px 50px -20px rgba(20, 33, 61, .35); border-color: var(--accent); }
.card.hide { display: none; }
.card .thumb { position: relative; height: 190px; overflow: hidden; display: grid; place-items: center; font-size: 4.5rem; }
.card .thumb::after {
  content: "View project"; position: absolute; inset: 0; display: grid; place-items: center;
  background: rgba(47, 75, 255, .92); color: #fff; font-weight: 700; font-family: var(--font-display); font-size: 1.3rem;
  transform: translateY(100%); transition: transform .4s cubic-bezier(.2,.8,.2,1);
}
.card:hover .thumb::after { transform: translateY(0); }
.card .thumb span { transition: transform .5s ease; }
.card:hover .thumb span { transform: scale(1.3) rotate(8deg); }
.t1 { background: var(--sun); } .t2 { background: var(--mint); } .t3 { background: #FFB4A2; }
.t4 { background: #BFC8FF; }    .t5 { background: #FFE9A8; }     .t6 { background: #A5E3F2; }
.card .body { padding: 1.4rem; display: flex; flex-direction: column; gap: .6rem; flex: 1; }
.card .body p { color: var(--muted); font-size: .98rem; }
.tags { display: flex; flex-wrap: wrap; gap: .4rem; margin-top: auto; padding-top: .6rem; }
.tag { font-size: .8rem; font-weight: 600; padding: .2rem .7rem; border-radius: 999px; background: var(--bg); border: 1px solid var(--line); }

/* filters */
.filters { display: flex; flex-wrap: wrap; gap: .6rem; margin: 1rem 0 2.5rem; }
.filter {
  font: inherit; font-weight: 600; cursor: pointer; padding: .5rem 1.2rem; border-radius: 999px;
  border: 2px solid var(--line); background: transparent; color: var(--ink);
  transition: background .25s, color .25s, border-color .25s, transform .2s;
}
.filter:hover { border-color: var(--accent); transform: translateY(-3px); }
.filter.active { background: var(--accent); border-color: var(--accent); color: #fff; }

/* ---------- About ---------- */
.about-grid { display: grid; grid-template-columns: 1fr 1.4fr; gap: 4rem; align-items: start; }
.portrait {
  aspect-ratio: 4/5; border-radius: 28px; background: var(--accent); color: #fff;
  display: grid; place-items: center; font-family: var(--font-display); font-weight: 800; font-size: 6rem;
  position: relative; overflow: hidden;
  transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform .15s ease-out;
}
.portrait::before { content: ""; position: absolute; width: 140%; aspect-ratio: 1; background: var(--sun); border-radius: 50%; bottom: -80%; right: -50%; transition: transform .6s ease; }
.portrait:hover::before { transform: scale(1.25) translate(-6%, -10%); }
.portrait span { position: relative; z-index: 1; }
.about-text p + p { margin-top: 1.1rem; }
.pills { display: flex; flex-wrap: wrap; gap: .6rem; margin-top: 1.5rem; }
.pill {
  padding: .45rem 1rem; border-radius: 999px; background: var(--surface); border: 1px solid var(--line); font-weight: 600;
  transition: transform .3s cubic-bezier(.3,1.8,.5,1), background .2s, color .2s;
}
.pill:hover { transform: translateY(-6px) rotate(-3deg); background: var(--ink); color: var(--sun); }

.timeline { position: relative; margin-top: 2.5rem; padding-left: 2rem; border-left: 3px solid var(--ink); }
.timeline-item { position: relative; padding-bottom: 2.2rem; }
.timeline-item::before {
  content: ""; position: absolute; left: calc(-2rem - 10px); top: .35rem; width: 17px; height: 17px;
  border-radius: 50%; background: var(--bg); border: 3px solid var(--ink); transition: background .3s, transform .3s;
}
.timeline-item:hover::before { background: var(--accent); border-color: var(--accent); transform: scale(1.4); }
.timeline-item .year { font-weight: 700; color: var(--accent); }
.timeline-item p { color: var(--muted); }

.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin-top: 3rem; }
.stat { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 1.4rem; transition: transform .3s, background .3s, color .3s; }
.stat:hover { transform: translateY(-6px); background: var(--ink); color: var(--bg); }
.stat b { display: block; font-family: var(--font-display); font-size: 2.6rem; line-height: 1; }

/* ---------- Contact ---------- */
.contact-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: 4rem; align-items: start; }
.field { position: relative; margin-bottom: 1.4rem; }
.field input, .field textarea {
  width: 100%; font: inherit; color: var(--ink); background: var(--surface);
  border: 2px solid var(--line); border-radius: 14px; padding: 1.4rem 1rem .6rem;
  transition: border-color .25s, box-shadow .25s;
}
.field textarea { min-height: 160px; resize: vertical; }
.field label {
  position: absolute; left: 1rem; top: 1rem; color: var(--muted); pointer-events: none;
  transition: transform .2s ease, color .2s; transform-origin: left top;
}
.field input:focus, .field textarea:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 4px rgba(47, 75, 255, .15); }
.field input:focus + label, .field input:not(:placeholder-shown) + label,
.field textarea:focus + label, .field textarea:not(:placeholder-shown) + label { transform: translateY(-.65rem) scale(.78); color: var(--accent); }
.field.error input, .field.error textarea { border-color: #D6336C; }
.field .msg { color: #D6336C; font-size: .88rem; margin-top: .3rem; display: none; }
.field.error .msg { display: block; }
.form-status { margin-top: 1rem; font-weight: 600; min-height: 1.6em; }
.form-status.ok { color: #1B8A5A; animation: pop .5s cubic-bezier(.3,1.8,.5,1); }
@keyframes pop { from { transform: scale(.8); opacity: 0; } to { transform: none; opacity: 1; } }

.contact-list { display: grid; gap: .9rem; }
.contact-link {
  display: flex; align-items: center; gap: 1rem; padding: 1.1rem 1.3rem; border-radius: var(--radius);
  background: var(--surface); border: 1px solid var(--line); font-weight: 600;
  transition: transform .3s ease, background .3s, color .3s, border-color .3s;
}
.contact-link .ico { font-size: 1.5rem; transition: transform .4s cubic-bezier(.3,1.8,.5,1); }
.contact-link small { display: block; font-weight: 400; color: var(--muted); transition: color .3s; }
.contact-link:hover { transform: translateX(10px); background: var(--ink); color: #fff; border-color: var(--ink); }
.contact-link:hover small { color: #B9C4DD; }
.contact-link:hover .ico { transform: rotate(-14deg) scale(1.3); }

/* ---------- Footer ---------- */
.site-footer { border-top: 1px solid var(--line); padding: 2rem 0; color: var(--muted); }
.site-footer .container { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
.site-footer a { transition: color .2s; }
.site-footer a:hover { color: var(--accent); }

/* ---------- Cursor follower (desktop only) ---------- */
.cursor-dot {
  position: fixed; top: 0; left: 0; z-index: 999; pointer-events: none;
  width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%;
  background: var(--accent); mix-blend-mode: multiply; opacity: 0;
  transition: width .25s, height .25s, margin .25s, background .25s, opacity .3s;
}
.cursor-dot.show { opacity: .85; }
.cursor-dot.big { width: 56px; height: 56px; margin: -28px 0 0 -28px; background: var(--sun); }
@media (hover: none) { .cursor-dot { display: none; } }

/* ---------- Scroll reveal ---------- */
.reveal { opacity: 0; transform: translateY(28px); transition: opacity .7s ease, transform .7s ease; }
.reveal.in { opacity: 1; transform: none; }

/* ---------- Responsive ---------- */
@media (max-width: 820px) {
  .menu-btn { display: block; }
  .nav-links {
    position: absolute; top: 72px; left: 0; right: 0; flex-direction: column; gap: 0;
    background: var(--bg); border-bottom: 1px solid var(--line);
    max-height: 0; overflow: hidden; transition: max-height .4s ease;
  }
  .nav-links.open { max-height: 320px; }
  .nav-links a { padding: 1rem 5%; }
  .nav-links a::after { display: none; }
  .about-grid, .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; }
  .portrait { max-width: 320px; }
  .shape.s1 { width: 220px; height: 220px; opacity: .6; }
  .shape.s2 { opacity: .6; }
  .cta-band { padding: 2.5rem 1.5rem; }
}

/* ---------- Respect "reduce motion" setting ---------- */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  .reveal { opacity: 1; transform: none; }
}

/* ---------- Home: profile picture beside the name ---------- */
.hero-name { display: flex; align-items: center; flex-wrap: wrap; gap: 1.2rem 2.2rem; }
.profile {
  --size: clamp(110px, 15vw, 190px);
  position: relative; flex: none; width: var(--size); height: var(--size);
  border-radius: 50%; background: var(--accent); color: #fff;
  border: 5px solid var(--bg);
  box-shadow: 0 0 0 4px var(--ink), 10px 12px 0 4px var(--sun);
  display: grid; place-items: center;
  font-family: var(--font-display); font-weight: 800; font-size: calc(var(--size) * .36);
  transform: perspective(700px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform .15s ease-out, box-shadow .35s ease;
}
.profile:hover { box-shadow: 0 0 0 4px var(--ink), 4px 5px 0 4px var(--mint); }
.profile img {
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; object-position: center top; border-radius: 50%;
}
.profile-wave {
  position: absolute; right: -6px; bottom: -4px; z-index: 2;
  width: 2.6rem; height: 2.6rem; display: grid; place-items: center;
  font-size: 1.5rem; background: var(--surface); border: 3px solid var(--ink); border-radius: 50%;
  transform-origin: 70% 70%;
}
.profile:hover .profile-wave { animation: wave .8s ease-in-out; }
@keyframes wave {
  0%, 100% { transform: rotate(0); }
  20% { transform: rotate(18deg) scale(1.15); }
  40% { transform: rotate(-14deg) scale(1.15); }
  60% { transform: rotate(18deg) scale(1.15); }
  80% { transform: rotate(-8deg); }
}
@media (max-width: 820px) { .hero-name { gap: 1rem 1.4rem; } }
