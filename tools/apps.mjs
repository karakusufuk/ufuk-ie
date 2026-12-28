// Builds the three app project pages (Master ID, PassPath, Match ID) from apps-content.mjs.
// Usage (from the tools folder): `npm run apps` writes ../site/master-id.html, passpath.html and match-id.html.
// Port of the approved boards' generator (board/app-pages/build.py): the same markup, CSS and JS, with the live site's
// head, header, footer, fonts and links. Read docs/ADDING-APP-SCREENS.md for the screens that are still to come.
//
// Media: the committed files in ../site/img/d/<slug>/ are the source of truth. When the approved boards sit next to the
// repo (../../board/app-pages) each referenced file is copied from there if it is missing or differs; otherwise nothing is copied.
// A screen marked `awaits` is included only if its file exists in ../site/img/d/<slug>/ (so no placeholder ever ships).
import { seoize } from './seo.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { APPS } from './apps-content.mjs';
import { igBlock, IG_HEAD, IG_SCRIPT } from './ig.mjs';

const here = path.dirname(new URL(import.meta.url).pathname);
const SITE_DIR = process.env.SITE || path.join(here, '../site');
const OUT = process.argv[2] || SITE_DIR;
const MEDIA = process.env.MEDIA || path.join(SITE_DIR, 'img/d');
const BOARD = process.env.BOARD || path.join(here, '../../board/app-pages');
const BOARD_DIR = { 'master-id': 'm', passpath: 'p', 'match-id': 't' };
const CARD_SRC = { 'master-id': 'next-masterid.jpg', passpath: 'next-passpath.jpg', 'match-id': 'next-matchid.jpg' };
const SITE = 'https://ufuk.ie';

/* ---------- CSS and JS of the boards (copied from build.py; the only changes are the integration ones noted below) ----------
   Changes against the board: the waiting-screen placeholder rules (.ph) are gone (no placeholder is ever rendered, and the
   footer's Instagram grid uses a .ph class of its own); the footer rules are the live footer's (.row instead of .row2, the
   WhatsApp icon size, pink focus ring on the dark ground). */
const CSS = String.raw`:root{
  --ground:#EEF1F5; --panel:#FFFFFF; --ink:#1A2238; --ink-2:#4D5873; --ink-3:#7A8398;
  --hair:#C9D0DB; --pink:#F7D2DE; --night:#151C2E; --slot:#E4E8EE;
  --f-display:'Bricolage Grotesque','Helvetica Neue',Arial,sans-serif;
  --f-body:'Geist','Helvetica Neue',Arial,sans-serif;
  --gap:100px; --wrap:1240px;
  --cw:300px; --ch:calc(var(--cw) * 874 / 402); --cr:calc(var(--cw) * .135);
  color-scheme:light;
}
*{box-sizing:border-box}
html{-webkit-tap-highlight-color:transparent}
html,body{background:var(--ground)}
body{margin:0;color:var(--ink);font-family:var(--f-body);font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit;text-decoration:none}
img,video{display:block;max-width:100%}
h1,h2,h3{font-family:var(--f-display);font-weight:600;margin:0;text-wrap:balance}
p{margin:0}
.top{position:fixed;top:env(safe-area-inset-top,0px);left:0;right:0;height:76px;z-index:40;background:var(--ground);display:flex;align-items:center;justify-content:space-between;padding:0 var(--gap)}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:41;background:var(--ground)}
.top .mark{font-family:var(--f-display);font-weight:600;font-size:20px;letter-spacing:-.02em}
.top nav{display:flex;gap:32px;font-size:16px}
.top nav a{color:var(--ink-2);transition:color .2s}.top nav a:hover,.top nav a[aria-current]{color:var(--ink)}
.wrap{width:min(var(--wrap),calc(100vw - 2*var(--gap)));margin:0 auto}
.open{position:relative;padding-top:max(140px,24vh)}
.open-in .wrap{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:48px;align-items:end}
.open h1{font-size:clamp(56px,7.4vw,122px);line-height:.9;letter-spacing:-.045em}
.open h1 span{display:block}
.open .sum{font-size:21px;line-height:1.45;color:var(--ink-2);max-width:26em;padding-bottom:10px}
.facts{padding-top:96px}
.facts-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) auto;gap:32px;align-items:start}
.facts dl{display:contents}
.facts dt{font-size:14px;color:var(--ink-3);margin-bottom:6px}
.facts dd{margin:0;font-size:17px}
.live-top{cursor:pointer;display:inline-flex;align-items:center;gap:8px;font-size:17px;color:var(--ink);padding-top:22px;white-space:nowrap;background:none;border:0;font-family:inherit}
.live-top i{font-style:normal;display:inline-block;animation:nudge 1.6s ease-in-out infinite;transform-origin:50% 30%}
@keyframes nudge{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(4px) scale(1.25)}}
html.pre body{visibility:hidden}
.laser{position:fixed;left:0;right:0;top:0;height:2px;background:var(--pink);z-index:30;pointer-events:none;will-change:transform;transform:translate3d(0,76px,0)}
.veil{position:fixed;left:0;right:0;top:0;height:120vh;background:var(--ground);z-index:29;pointer-events:none;will-change:transform;transform:translate3d(0,76px,0)}
/* scroll hint: a small pink box at the centre of the waiting line; the dark arrow slides down out of it and the next one slides in from the top */
.laser .hint{position:absolute;left:50%;top:1px;width:35px;height:50px;margin:-25px 0 0 -17.5px;box-sizing:border-box;border:1px solid var(--pink);border-radius:7.5px;background:var(--ground);overflow:hidden;opacity:0;visibility:hidden;transition:opacity .4s ease,visibility 0s .4s}
.laser .hint.on{opacity:1;visibility:visible;transition:opacity .8s ease}
.laser .hint span{position:absolute;left:0;right:0;top:-48px;animation:hint 2.8s infinite}
.laser .hint:not(.on) span{animation-play-state:paused}
.laser .hint i{display:block;height:48px;font-size:30px;line-height:48px;font-style:normal;text-align:center;color:var(--ink)}
@keyframes hint{0%{transform:translateY(0)}50%{transform:translateY(0);animation-timing-function:cubic-bezier(.45,0,.3,1)}100%{transform:translateY(48px)}}
.dock{position:fixed;right:32px;bottom:28px;z-index:35;display:flex;gap:10px;opacity:0;transform:translateY(16px);pointer-events:none;visibility:hidden;transition:opacity .35s ease,transform .35s cubic-bezier(.2,.7,.2,1),visibility 0s .35s}
.dock.on{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition-delay:0s}
.btn{display:inline-flex;align-items:center;gap:10px;background:var(--pink);color:var(--night);font-weight:500;font-size:17px;line-height:1.2;padding:16px 26px;white-space:nowrap;transition:background .25s,color .25s}
.btn:hover{background:var(--night);color:#fff}
.btn:focus-visible,a:focus-visible,button:focus-visible{outline:2px solid var(--ink);outline-offset:4px}
button:focus:not(:focus-visible),a:focus:not(:focus-visible){outline:none}

/* cover: the app opening in a slot cut into the page; it starts when it comes into view */
.cover{display:flex;justify-content:center;margin-top:64px}
.cslot{position:relative;width:var(--cw);height:var(--ch);border-radius:var(--cr);background:var(--slot);
  box-shadow:inset 0 2px 3px rgba(26,34,56,.20),inset 0 -1px 0 rgba(255,255,255,.75),0 1px 0 rgba(255,255,255,.9)}
.cslot .screen{background:var(--slot)}

/* the phone screen: frameless, floating over the coloured panel, turning towards the note */
.sw-wrap{position:relative;width:var(--cw);height:var(--ch);flex:none}
.stage{position:absolute;inset:0;transform-style:preserve-3d;will-change:transform}
.screen{position:absolute;inset:0;border-radius:var(--cr);overflow:hidden;background:#0b0d1a;clip-path:inset(0 round var(--cr))}
.pnl .screen{box-shadow:0 0 0 1px rgba(255,255,255,.06)}
.shade{position:absolute;inset:0;border-radius:var(--cr);pointer-events:none;box-shadow:0 34px 60px -18px rgba(0,0,14,.75),0 10px 22px -10px rgba(0,0,14,.5)}
.ui{position:absolute;left:0;top:0;width:402px;height:874px;transform-origin:0 0;transform:scale(var(--k,.746));font-family:Inter,-apple-system,'Helvetica Neue',Arial,sans-serif}
.scr{position:absolute;inset:0;transform:translateX(100%);background:#0b0d1a;overflow:hidden}
.scr.on{transform:none}
.scr>img,.scr>video{position:absolute;left:0;top:0;width:402px;height:874px;object-fit:cover;max-width:none}
.scr .dim{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:9}
.scr .alt{opacity:0}
.tap{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(255,255,255,.55);opacity:0;pointer-events:none;z-index:8}
.bar{position:absolute}
.bar i{box-shadow:0 0 8px rgba(110,200,255,.55)}

/* sections and half-page blocks */
.sec{margin-top:200px}
.sec.bare{margin-top:120px}
.cover+.sec.bare{margin-top:160px}
.sec>h2{font-size:clamp(34px,3.2vw,52px);line-height:1;letter-spacing:-.035em;margin-bottom:64px}
.blk{position:relative;width:100vw;margin-left:calc(50% - 50vw);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;margin-bottom:120px}
.blk:last-child{margin-bottom:0}
.blk .pnl{grid-row:1;position:relative;display:flex;justify-content:center;align-items:center;padding-block:72px;perspective:1500px;
  background:radial-gradient(120% 90% at 30% 10%,var(--c1) 0%,var(--c2) 55%,var(--c3) 100%)}
.blk[data-side="r"] .pnl{grid-column:2}
.blk[data-side="l"] .pnl{grid-column:1}
.blk .note{grid-row:1;position:relative;z-index:1;min-width:0}
.blk[data-side="r"] .note{grid-column:1;padding-left:max(var(--gap),calc((100vw - var(--wrap)) / 2));padding-right:88px}
.blk[data-side="l"] .note{grid-column:2;padding-left:88px;padding-right:max(var(--gap),calc((100vw - var(--wrap)) / 2))}
.note>div{max-width:440px}
.blk[data-side="r"] .note>div{margin-left:auto}
.note b{display:block;font-family:var(--f-display);font-weight:600;font-size:23px;letter-spacing:-.02em;line-height:1.15;margin-bottom:10px}
.note p{color:var(--ink-2);font-size:17px;line-height:1.55}
.blk svg.pin{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:5}
.pin line.a{stroke:var(--ink);stroke-width:3}
.pin line.b{stroke:#fff;stroke-width:3}
.pin circle{fill:#fff}
.blk[data-big] .pnl{padding-block:96px}
.blk[data-big] .sw-wrap{--cw:360px}
.trio{display:flex;gap:28px}
.trio .sw-wrap{--cw:200px}

.kit{display:grid;grid-template-columns:minmax(0,1fr);gap:40px}
.kit .p{background:var(--panel);padding:44px 48px}
.kit .p small{display:block;font-size:14px;color:var(--ink-3);margin-bottom:28px}
.sw{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.sw div{display:flex;flex-direction:column;gap:10px}
.sw i{display:block;height:96px}
.sw span{font-size:14px;color:var(--ink-2)}

.closing{margin-top:200px;display:flex;justify-content:space-between;align-items:flex-end;gap:40px;flex-wrap:wrap}
.closing p{font-size:19px;color:var(--ink-2);max-width:30em}
.stores{display:flex;gap:14px;flex-wrap:wrap}
.store{display:inline-flex;align-items:center;gap:12px;background:var(--night);color:#fff;padding:12px 22px 12px 18px;min-width:196px;transition:background .25s}
.store:hover{background:#000}
.store svg{width:26px;height:26px;flex:none}
.store span{display:flex;flex-direction:column;line-height:1.1}
.store small{font-size:12px;color:rgba(255,255,255,.72)}
.store b{font-size:20px;font-weight:500;letter-spacing:-.01em}
.next{margin-top:120px}
.next a{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:48px;align-items:center;background:var(--panel);padding:16px}
.next small{display:block;font-size:15px;color:var(--ink-3);margin-bottom:10px;padding-left:24px}
.next b{display:block;font-family:var(--f-display);font-weight:600;font-size:clamp(34px,3.6vw,56px);letter-spacing:-.035em;line-height:1;padding-left:24px}
.next span{display:block;margin-top:12px;color:var(--ink-2);padding-left:24px}
.next .frame{aspect-ratio:16/9;overflow:hidden;max-width:100%}
.next .frame img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}
.next a:hover .frame img{transform:scale(1.03)}
.end{margin-top:200px;margin-left:var(--gap);position:relative;z-index:31}
.foot{background:var(--night);color:#EEF0F4;padding:140px var(--gap) 56px}
.foot h2{font-size:clamp(52px,7vw,120px);line-height:.92;letter-spacing:-.045em;color:var(--pink);max-width:12ch}
.foot .row{display:flex;flex-wrap:wrap;gap:28px;align-items:center;margin-top:48px}
.foot .btn svg{width:20px;height:20px}
.foot .btn:hover{background:#fff;color:var(--night)}
.foot a:focus-visible{outline-color:var(--pink)}
.foot .mail{font-size:20px;user-select:all}
.foot .base{display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px;padding-top:96px;color:#8D95A3;font-size:15px}
@media (max-width:900px){
  .blk[data-big] .sw-wrap{--cw:min(300px,78vw)}
  :root{--gap:20px;--cw:min(270px,70vw)}
  .top{height:64px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}.top nav{gap:20px;font-size:15px}
  .open{padding-top:120px}.open-in .wrap{grid-template-columns:1fr;gap:18px}
  .open .sum{font-size:18px}
  .facts{padding-top:72px}.facts-row{grid-template-columns:1fr 1fr;gap:20px}
  .dock{left:16px;right:16px;bottom:16px}.dock .btn{flex:1;justify-content:center;padding:14px 12px;font-size:15px}
  .blk{grid-template-columns:minmax(0,1fr);margin-bottom:80px}
  .blk .pnl,.blk .note{grid-column:1!important;grid-row:auto}
  .blk .pnl{padding-block:56px}
  .blk .note{padding:28px max(16px,env(safe-area-inset-right,0px)) 0 max(16px,env(safe-area-inset-left,0px))!important}
  .blk svg.pin{display:none}
  .trio{gap:10px}.trio .sw-wrap{--cw:min(104px,28vw)}
  .next a{grid-template-columns:1fr}
  .kit .p{padding:28px 24px}.sw{grid-template-columns:repeat(2,minmax(0,1fr))}
  .sec{margin-top:140px}.sec>h2{margin-bottom:40px}
  .end{margin-left:0}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}`;

const OPENING_JS = String.raw`(function () {
  var html = document.documentElement, line = document.querySelector('.laser'), veil = document.querySelector('.veil'),
      end = document.querySelector('.end'), bar = document.querySelector('.top'), dock = document.querySelector('.dock'),
      sum = document.querySelector('.open .sum'), h1 = document.querySelector('.open h1');
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var ready = false, user = false;
  (function check(tries, still) {
    if (!location.hash && window.scrollY !== 0) { window.scrollTo(0, 0); still = 0; } else still++;
    if ((still >= 3 || tries > 40) && document.readyState !== 'loading') { ready = true; html.classList.remove('pre'); return; }
    requestAnimationFrame(function () { check(tries + 1, still); });
  })(0, 0);
  var opened = false, openedAt = 0, print = 0, drop = 0, started = 0;
  function open() { if (opened || !ready) return; opened = true; openedAt = performance.now(); }
  if (reduce || location.hash) { opened = true; print = 1; drop = 1; }
  var lastWheel = 0;
  addEventListener('wheel', function (e) {
    if (e.ctrlKey) return; user = true;
    var now = performance.now(), gap = now - lastWheel; lastWheel = now;
    if (!opened) { e.preventDefault(); if (e.deltaY > 0) open(); return; }
    /* the gesture that opened the page never also scrolls it: its trailing inertia is absorbed for 0.9 s, and for as long as it
       keeps coming without a pause (up to 1.6 s); a new gesture after a pause scrolls normally */
    if (scrollY < 4 && (now - openedAt < 900 || (gap < 200 && now - openedAt < 1600))) e.preventDefault();
  }, { passive: false });
  var ty = null;
  addEventListener('touchstart', function (e) { user = true; ty = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchmove', function (e) {
    if (!opened && ty != null && ty - e.touches[0].clientY > 8) { if (e.cancelable) e.preventDefault(); open(); }
  }, { passive: false });
  addEventListener('keydown', function (e) { if (!opened && ['ArrowDown', 'PageDown', ' ', 'End'].indexOf(e.key) > -1) { user = true; e.preventDefault(); open(); } });
  addEventListener('scroll', function () { if (user && ready && scrollY > 30) open(); }, { passive: true });
  document.getElementById('seeIt').addEventListener('click', function () {
    user = true; var go = function () { document.getElementById('b-cover').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
    if (!opened) { open(); setTimeout(go, 1000); } else go();
  });
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  /* the scroll hint sits on the line while it waits under the title, and leaves for good once the visitor scrolls */
  var hint = null;
  if (line) { hint = document.createElement('span'); hint.className = 'hint'; hint.innerHTML = '<span><i>↓</i><i>↓</i></span>'; line.appendChild(hint); }
  var last = 0;
  function frame(ts) {
    var dt = last ? Math.min(64, ts - last) : 16; last = ts;
    if (ready && !started) started = ts;
    if (ready && print < 1 && ts - started > 250) print = Math.min(1, print + dt / 1500);
    if (opened && print >= 1 && drop < 1) drop = Math.min(1, drop + dt / 950);
    if (opened && print < 1) print = Math.min(1, print + dt / 400);
    var vh = innerHeight, hb = bar.getBoundingClientRect().bottom, ft = end.getBoundingClientRect().top;
    var textEnd = Math.max(sum.getBoundingClientRect().bottom, h1.getBoundingClientRect().bottom);
    var home = Math.min(vh - 60, textEnd + 44), low = vh - 36;
    var y = hb + (home - hb) * easeOut(print);
    if (drop > 0) y = home + (low - home) * ease(drop);
    if (drop >= 1) y = low;
    y = Math.max(hb, y);
    var locked = ft <= y + .5; if (locked) y = ft;
    var v = 'translate3d(0,' + y.toFixed(2) + 'px,0)';
    line.style.transform = v; veil.style.transform = v;
    line.style.opacity = locked ? '0' : '1';
    if (hint) hint.classList.toggle('on', print >= 1 && !opened);
    dock.classList.toggle('on', ft > vh - 10 && drop >= 1 && scrollY > 240);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* note lines: one straight line from the note, across the panel, a short way into the screen */
  var pins = [].slice.call(document.querySelectorAll('.blk'));
  function drawPins() {
    pins.forEach(function (b) {
      var svg = b.querySelector('svg.pin'); if (!svg) return;
      var nd = b.querySelector('.note>div'); nd.style.transform = '';
      if (innerWidth <= 900) { svg.innerHTML = ''; return; }
      var br = b.getBoundingClientRect(), p = b.querySelector('.pnl').getBoundingClientRect(), w = b.querySelectorAll('.pnl .sw-wrap'), n = b.querySelector('.note b').getBoundingClientRect();
      var noteLeft = n.left < p.left, m = (noteLeft ? w[0] : w[w.length - 1]).getBoundingClientRect(), depth = m.width * .07;
      var y = n.top - br.top + n.height / 2, py = b.getAttribute('data-py');
      if (py) {                      /* this note points at one thing on the screen: the note moves to sit level with it */
        y = m.top - br.top + (+py) * m.height / 874;
        var dr = nd.getBoundingClientRect(), dy = y - (n.top - br.top + n.height / 2);
        dy = Math.max(-(dr.top - br.top) + 24, Math.min(br.bottom - dr.bottom - 24, dy));
        nd.style.transform = 'translateY(' + dy + 'px)'; n = b.querySelector('.note b').getBoundingClientRect();
        y = n.top - br.top + n.height / 2;
      }
      else y = Math.max(m.top - br.top + 40, Math.min(m.bottom - br.top - 40, y));
      var nx = noteLeft ? n.right - br.left + 22 : n.left - br.left - 22;
      var pe = noteLeft ? p.left - br.left : p.right - br.left;
      var se = noteLeft ? m.left - br.left : m.right - br.left;
      var px = noteLeft ? se + depth : se - depth;
      svg.setAttribute('viewBox', '0 0 ' + br.width + ' ' + br.height);
      svg.innerHTML = '<line class="a" x1="' + nx + '" y1="' + y + '" x2="' + pe + '" y2="' + y + '"/><line class="b" x1="' + pe + '" y1="' + y + '" x2="' + px + '" y2="' + y + '"/><circle cx="' + px + '" cy="' + y + '" r="6"/>';
    });
  }
  addEventListener('resize', drawPins); addEventListener('load', drawPins);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawPins);
  drawPins();
})();`;

const BLOCKS_JS = String.raw`/* ---------- app blocks ----------
   The screens arrive one after another as soon as a block comes into view: a tap, then the next screen pushes in,
   reading screens stay a little longer. All the while the whole screen turns slowly from facing away from the note
   to facing it. At the end it turns back while the first screen returns, and the block plays again. */
(function () {
  var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  function fit() { document.querySelectorAll('.sw-wrap, .cslot').forEach(function (s) { var k = s.clientWidth / 402; s.querySelectorAll('.ui').forEach(function (u) { u.style.setProperty('--k', k); }); }); }
  addEventListener('resize', fit); fit();
  function anim(el, frames, opt) {
    return new Promise(function (res) {
      var a = el.animate(frames, Object.assign({ fill: 'forwards' }, opt));
      a.onfinish = function () { try { a.commitStyles(); } catch (e) {} a.cancel(); res(); };
    });
  }
  function tap(ui, x, y) {
    var t = document.createElement('i'); t.className = 'tap'; t.style.left = x + 'px'; t.style.top = y + 'px'; ui.appendChild(t);
    return anim(t, [{ opacity: .6, transform: 'scale(.4)' }, { opacity: .45, transform: 'scale(1)', offset: .4 }, { opacity: 0, transform: 'scale(1.5)' }], { duration: 520, easing: 'ease-out' }).then(function () { t.remove(); });
  }
  function playVideo(v) {
    return new Promise(function (res) {
      v.currentTime = 0; var p = v.play(); if (p && p.catch) p.catch(function () {});
      var done = false, fin = function () { if (!done) { done = true; res(); } };
      v.onended = fin; setTimeout(fin, ((v.duration || 12) * 1000 / (v.playbackRate || 1)) + 600);
    });
  }
  var ANG = 17, P = function (a) { return 'rotateY(' + a + 'deg)'; };

  function Blk(el, flow) {
    this.el = el; this.flow = flow;
    var s = el.getAttribute('data-side') === 'r' ? 1 : -1;     /* panel on the right: note on the left */
    this.a0 = ANG * s; this.a1 = -ANG * s;                      /* start facing away from the note, end facing it */
    this.wraps = [].slice.call(el.querySelectorAll('.pnl .sw-wrap'));
    this.stages = this.wraps.map(function (w) { return w.querySelector('.stage'); });
    this.ui = this.wraps[0].querySelector('.ui');
    this.scr = [].slice.call(this.ui.children).filter(function (c) { return c.classList.contains('scr'); }); this.i = 0;
    this.dur = flow.dur || 8000;
  }
  Blk.prototype.go = function (n) {
    var a = this.scr[this.i], b = this.scr[n]; this.i = n;
    var E = 'cubic-bezier(.32,.72,0,1)', D = 360;
    return Promise.all([
      anim(b, [{ transform: 'translateX(100%)' }, { transform: 'translateX(0)' }], { duration: D, easing: E }),
      anim(a, [{ transform: 'translateX(0)' }, { transform: 'translateX(-30%)' }], { duration: D, easing: E }),
      anim(a.querySelector('.dim'), [{ opacity: 0 }, { opacity: .35 }], { duration: D, easing: E })
    ]).then(function () { a.style.transform = 'translateX(100%)'; a.querySelector('.dim').style.opacity = 0; });
  };
  Blk.prototype.fade = function (n) {      /* the same screen changing state in place */
    var a = this.scr[this.i], b = this.scr[n]; this.i = n;
    b.style.transform = 'none'; b.style.zIndex = 3; b.style.opacity = 0;
    return anim(b, [{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' }).then(function () { a.style.transform = 'translateX(100%)'; b.style.zIndex = ''; });
  };
  Blk.prototype.scroll = function (n) {   /* the same page scrolled further down */
    var a = this.scr[this.i], b = this.scr[n]; this.i = n;
    var E = 'cubic-bezier(.45,0,.2,1)', D = 560;
    b.style.transform = 'none'; b.style.zIndex = 3;
    return Promise.all([
      anim(b, [{ transform: 'translateY(38%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: D, easing: E }),
      anim(a, [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-38%)', opacity: 0 }], { duration: D, easing: E })
    ]).then(function () { a.style.transform = 'translateX(100%)'; a.style.opacity = ''; b.style.zIndex = ''; });
  };
  Blk.prototype.home = function () {
    if (this.i === 0) return Promise.resolve();
    var a = this.scr[this.i], f = this.scr[0]; this.i = 0;
    f.style.transform = 'none'; f.style.zIndex = 4; f.style.opacity = 0;
    return anim(f, [{ opacity: 0 }, { opacity: 1 }], { duration: 650 }).then(function () { a.style.transform = 'translateX(100%)'; f.style.zIndex = ''; });
  };
  Blk.prototype.step = function (s) {
    var b = this, k = s[0];
    if (k === 'h') return wait(s[1]);
    if (k === 't') return tap(b.ui, s[1], s[2]);
    if (k === 'g') return b.go(s[1]);
    if (k === 'f') return b.fade(s[1]);
    if (k === 'u') return b.scroll(s[1]);
    if (k === 'v') { var v = b.scr[b.i].querySelector('video'); if (s[1]) v.playbackRate = s[1]; return playVideo(v); }
    return Promise.resolve();
  };
  Blk.prototype.turn = function (from, to, ms, easing) {
    return Promise.all(this.stages.map(function (st) { return anim(st, [{ transform: P(from) }, { transform: P(to) }], { duration: ms, easing: easing || 'linear' }); }));
  };
  Blk.prototype.loop = async function () {
    var b = this;
    b.stages.forEach(function (st) { st.style.transform = P(b.a0); });
    b.scr.forEach(function (s, i) { s.style.transform = i ? 'translateX(100%)' : 'none'; });
    if (reduce) { b.stages.forEach(function (st) { st.style.transform = P(b.a1 * .4); }); return; }
    for (;;) {
      var t0 = performance.now(), turn = b.turn(b.a0, b.a1, b.dur, 'cubic-bezier(.35,.05,.65,.95)');
      for (var i = 0; i < b.flow.steps.length; i++) await b.step(b.flow.steps[i]);
      await turn;
      b.dur = Math.max(3000, performance.now() - t0);            /* the turn lasts exactly as long as the story */
      await wait(900);
      await Promise.all([b.home(), b.turn(b.a1, b.a0, 900, 'cubic-bezier(.45,0,.3,1)')]);
      await wait(350);
    }
  };

  /* cover: plays once it comes into view, then again after a short rest */
  async function cover(el, c) {
    var ui = el.querySelector('.ui'), scr = [].slice.call(ui.querySelectorAll('.scr'));
    if (reduce) return;
    if (c.kind === 'video') {
      var v = scr[0].querySelector('video');
      for (;;) { await playVideo(v); await wait(c.rest || 1800); }
    }
    if (c.kind === 'fade') {
      var i = 0;
      for (;;) { await wait(c.hold || 1800); var n = (i + 1) % scr.length; scr[n].style.transform = 'none'; scr[n].style.zIndex = 2;
        await anim(scr[n], [{ opacity: 0 }, { opacity: 1 }], { duration: 600 }); scr[i].style.transform = 'translateX(100%)'; scr[n].style.zIndex = ''; i = n; }
    }
    if (c.kind === 'bar') {
      var bar = ui.querySelector('.bar'), fill = bar.querySelector('i');
      for (;;) {
        fill.style.opacity = 1;
        await anim(fill, [{ width: '0px' }, { width: (c.w * .55) + 'px', offset: .55 }, { width: c.w + 'px' }], { duration: 1600, easing: 'cubic-bezier(.45,.05,.3,1)' });
        if (c.once) return;                                        /* a loading bar that fills once and stays full */
        await wait(800);
        await anim(fill, [{ opacity: 1 }, { opacity: 0 }], { duration: 380 }); fill.style.width = '0px'; await wait(500);
      }
    }
  }

  document.querySelectorAll('.blk[id], #b-cover').forEach(function (el) {
    var go = function () {
      if (el._go) return; el._go = 1;
      if (el.id === 'b-cover') cover(el, COVER); else new Blk(el, FLOW[el.id]).loop();
    };
    if (el.id !== 'b-cover' && FLOW[el.id]) {           /* hold the first pose until it starts */
      var s = el.getAttribute('data-side') === 'r' ? 1 : -1;
      el.querySelectorAll('.pnl .stage').forEach(function (st) { st.style.transform = 'rotateY(' + (ANG * s) + 'deg)'; });
    }
    if ('IntersectionObserver' in window) {
      var full = el.id === 'b-cover', io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (full ? e.intersectionRatio >= .98 : e.isIntersecting) { go(); io.disconnect(); } }); }, { threshold: full ? [.98, 1] : .3 });
      io.observe(el);
    } else go();
  });
})();`;

const APPLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8-.1 0-2.6-1-2.6-4zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"/></svg>';
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34A853" d="M3.6 2.3 13.4 12 3.6 21.7c-.4-.2-.6-.6-.6-1.1V3.4c0-.5.2-.9.6-1.1z"/><path fill="#FBBC04" d="M16.8 15.4 13.4 12l3.4-3.4 3.9 2.2c1.1.6 1.1 1.8 0 2.4l-3.9 2.2z"/><path fill="#4285F4" d="M16.8 15.4 13.4 12 3.6 21.7c.4.2.9.2 1.4-.1l11.8-6.2z"/><path fill="#EA4335" d="M16.8 8.6 5 2.4c-.5-.3-1-.3-1.4-.1L13.4 12l3.4-3.4z"/></svg>';
// the live footer's WhatsApp icon (same as build.mjs)
const WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.76 4.88-1.28A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-2.9.76.78-2.83-.2-.3A8.2 8.2 0 1 1 12 20.2z"/><path fill="currentColor" d="M16.6 14.1c-.25-.13-1.48-.73-1.7-.81-.23-.08-.4-.13-.56.12-.17.25-.65.81-.8.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.23.9 2.43 1.03 2.6.12.16 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.08.15-1.19-.06-.1-.23-.17-.48-.29z"/></svg>';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
/* JSON the way the boards print it (", " and ": " separators), so the script blocks can be compared with the boards */
const pj = (v) => Array.isArray(v) ? '[' + v.map(pj).join(', ') + ']'
  : v && typeof v === 'object' ? '{' + Object.entries(v).map(([k, x]) => JSON.stringify(k) + ': ' + pj(x)).join(', ') + '}'
  : JSON.stringify(v);

/* ---------- waiting screens ---------- */
const have = (slug, file) => fs.existsSync(path.join(MEDIA, slug, file));
const isThere = (slug) => (s) => !s.awaits || have(slug, s.img);

/* A block's steps are cut into beats, one per screen: the beat of screen k is the tap (if any) and the "go", "fade" or "scroll" that
   bring it in, plus everything up to the next beat. Taking a screen out takes its beat out, and the later screens move up.
   The time a removed beat took is taken off the turn, so every remaining screen keeps its own timing. */
const TIME = { t: 520, g: 360, f: 380, u: 560 };
const BRINGS_IN = (s) => s[0] === 'g' || s[0] === 'f' || s[0] === 'u';
const beatTime = (steps) => steps.reduce((n, s) => {
  if (s[0] === 'h') return n + s[1];
  if (s[0] === 'v') throw new Error('a waiting screen may not play a video');
  return n + TIME[s[0]];
}, 0);
function beats(steps) {
  const at = [];                                     /* index of the first step of each beat after the first */
  steps.forEach((s, gi) => {
    if (!BRINGS_IN(s)) return;
    let j = gi - 1;
    while (j >= 0 && steps[j][0] === 'h') j--;
    at.push(j >= 0 && steps[j][0] === 't' ? j : gi);
  });
  const out = [{ screen: 0, steps: steps.slice(0, at.length ? at[0] : steps.length) }];
  at.forEach((from, k) => {
    const part = steps.slice(from, k + 1 < at.length ? at[k + 1] : steps.length);
    const to = part.find(BRINGS_IN)[1];
    if (to !== k + 1) throw new Error('steps do not bring the screens in order: expected ' + (k + 1) + ', got ' + to);
    out.push({ screen: to, steps: part });
  });
  return out;
}
function reduceFlow(b, keep) {                       /* keep[i]: is screen i there? */
  if (keep.every(Boolean)) return { steps: b.steps, dur: b.dur };
  if (!keep[0]) throw new Error(b.id + ': the first screen may not be a waiting one');
  const all = beats(b.steps); let steps = [], removed = 0, n = 0;
  const newIndex = keep.map((k) => (k ? n++ : -1));
  for (const bt of all) {
    if (!keep[bt.screen]) { removed += beatTime(bt.steps); continue; }
    steps = steps.concat(bt.steps.map((s) => (BRINGS_IN(s) ? [s[0], newIndex[s[1]]] : s)));
  }
  return { steps, dur: Math.max(3000, b.dur - removed) };
}

/* ---------- markup ---------- */
function screensHTML(list, slug) {
  return list.map((s, i) => {
    const on = i === 0 ? ' on' : '', alt = esc(s.alt || ''), dir = `img/d/${slug}`;
    if (s.vid) {
      const pa = s.poster ? ` poster="${dir}/${s.poster}"` : '';
      return `<div class="scr${on}"><video src="${dir}/${s.vid}"${pa} muted playsinline preload="auto"></video><div class="dim"></div></div>`;
    }
    return `<div class="scr${on}"><img src="${dir}/${s.img}" alt="${alt}"><div class="dim"></div></div>`;
  }).join('');
}
const phone = (list, slug, extra = '') => `<div class="sw-wrap"><div class="stage"><div class="shade"></div><div class="screen"><div class="ui">${screensHTML(list, slug)}${extra}</div></div></div></div>`;
const storeLink = (url, cls, inner) => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${inner}</a>`;

function page(d) {
  const slug = d.slug, there = isThere(slug);
  const flow = {};
  const sections = [];
  for (const sec of d.sections) {
    const inner = [];
    for (const b of sec.blocks) {
      const list = b.screens.filter(there);
      if (!list.length) continue;                     /* every screen of this block is still to come: the block is left out */
      const keep = b.screens.map(there);
      const py = b.py != null ? ` data-py="${b.py}"` : '';
      const cs = b.c ? ` style="--c1:${b.c[0]};--c2:${b.c[1]};--c3:${b.c[2]}"` : '';   /* a block with a panel colour of its own */
      const big = b.big ? ' data-big="1"' : '';                                                  /* a larger phone */
      inner.push(`<div class="blk" data-side="${b.side}" id="${b.id}"${py}${big}${cs}>`
        + `<div class="pnl">${phone(list, slug)}</div>`
        + `<div class="note"><div><b>${b.title}</b><p>${b.text}</p></div></div>`
        + `<svg class="pin" aria-hidden="true"></svg></div>`);
      flow[b.id] = reduceFlow(b, keep);
    }
    if (inner.length) sections.push(`<section class="sec bare wrap" aria-label="${sec.h}">${inner.join('')}</section>`);   /* no empty sections */
  }

  const c = d.cover;
  if (!c.screens.every(there)) throw new Error(slug + ': the cover needs all its screens');
  let coverExtra = '';
  if (c.kind === 'bar') {
    const [x, y, w, h] = c.rect;
    coverExtra = `<div class="bar" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${h / 2}px;background:${c.track}">`
      + `<i style="display:block;height:100%;width:0;border-radius:${h / 2}px;background:${c.fill}"></i></div>`;
  }
  const coverHTML = `<div class="cover"><div class="cslot" id="b-cover"><div class="stage"><div class="screen"><div class="ui">${screensHTML(c.screens, slug)}${coverExtra}</div></div></div></div></div>`;
  const coverCfg = Object.fromEntries(Object.entries(c).filter(([k]) => k !== 'screens'));
  if (c.kind === 'bar') coverCfg.w = c.rect[2];

  const facts = d.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  const sw = d.colours.map(([nm, hx]) => `<div><i style="background:${hx}"></i><span>${nm}</span></div>`).join('');
  const stores = (d.appstore ? storeLink(d.appstore, 'store', `${APPLE}<span><small>Download on the</small><b>App Store</b></span>`) : '')
    + (d.play ? storeLink(d.play, 'store', `${PLAY}<span><small>Get it on</small><b>Google Play</b></span>`) : '');
  const nx = d.next;
  const nxImg = `<img src="${nx.img}" width="${nx.w || 1200}" height="${nx.h || 675}" alt="" loading="lazy">`;
  const docTitle = `${d.title} · ufuk.ie`;
  const url = `${SITE}/${slug}.html`;

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(docTitle)}</title>
${headMeta({ title: docTitle, desc: d.sum, url, image: slug })}
<script>try{history.scrollRestoration='manual'}catch(e){}if(!location.hash){document.documentElement.className='pre';window.scrollTo(0,0);setTimeout(function(){document.documentElement.classList.remove('pre')},1500);}</script>
${FONT_HEAD(slug)}
<style>
/* ufuk.ie app project page (${d.title}), built on the KUS page. Same tokens as the live site.
   Each block is a half-page panel in the app's own colour with the frameless screen floating on it. */
${CSS}
:root{--c1:${d.c[0]};--c2:${d.c[1]};--c3:${d.c[2]}}
</style>
${IG_HEAD('', true)}
<!-- GoatCounter: çerezsiz ziyaret sayımı, kişisel veri tutmaz -->
<script>window.goatcounter = { path: function (p) { return location.host + p } }</script>
<script data-goatcounter="https://ufuk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</head><body>
${HEADER}
<div class="veil" aria-hidden="true"></div><div class="laser" aria-hidden="true"></div>
<main>
<section class="open" aria-label="${esc(d.title)}">
  <div class="open-in"><div class="wrap"><h1><span>${d.h1[0]}</span><span>${d.h1[1]}</span></h1><p class="sum">${d.sum}</p></div></div>
  <div class="facts"><div class="wrap"><div class="facts-row"><dl>${facts}</dl>
  <button class="live-top" type="button" id="seeIt">See it working <i aria-hidden="true">↓</i></button></div></div></div>
</section>
${coverHTML}
${sections.join('')}
<section class="sec wrap"><h2>Colour</h2><div class="kit"><div class="p"><small>Colour</small><div class="sw">${sw}</div></div></div></section>
<section class="closing wrap">${d.web ? `<div><p>${d.closing}</p><p style="font-size:15px;margin-top:10px">${d.web.map(([url, ad]) => `<a style="text-decoration:underline;text-underline-offset:3px" href="${url}">${ad}</a>`).join(' · ')}</p></div>` : `<p>${d.closing}</p>`}${stores ? `<div class="stores">${stores}</div>` : ''}</section>
<section class="next wrap" aria-label="Next project"><a href="${nx.href}"><div><small>Next project</small><b>${nx.name}</b><span>${nx.line}</span></div><div class="frame">${nxImg}</div></a></section>
</main>
${FOOTER}
<div class="dock" aria-label="Quick links">${d.appstore ? storeLink(d.appstore, 'btn', 'App Store') : ''}<a class="btn" href="${nx.href}">${nx.name} <span aria-hidden="true">→</span></a></div>
<script>${OPENING_JS}</script>
<script>
var COVER = ${pj(coverCfg)};
var FLOW = ${pj(flow)};
${BLOCKS_JS}
</script>
${IG_SCRIPT()}
</body></html>
`;
}

/* ---------- the live site's head, header and footer (same text as build.mjs writes for the project pages) ---------- */
const headMeta = ({ title, desc, url, image }) => `<meta name="theme-color" content="#EEF1F5">
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="ufuk.ie"><meta property="og:locale" content="en_IE">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/img/og/${image}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.ico" sizes="32x32"><link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="manifest" href="site.webmanifest">`;
const FONT_HEAD = (slug) => `<link rel="preload" as="font" type="font/woff2" href="fonts/bricolage-grotesque-latin-opsz-normal.woff2" crossorigin><link rel="preload" as="font" type="font/woff2" href="fonts/geist-latin-wght-normal.woff2" crossorigin>
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="fonts/p-${slug}.css">`;
const HEADER = '<header class="top"><a class="mark" href="index.html">ufuk.ie</a><nav aria-label="Main"><a href="work.html" aria-current="page">Work</a><a href="about.html">About</a><a href="contact.html">Contact</a></nav></header>';
const FOOTER = `<div class="end"><footer class="foot">
  <h2>Tell me about your business.</h2>
  <div class="row"><a class="btn" href="https://wa.me/353832079387?text=Hi%20Ufuk%2C%20I%20found%20you%20on%20ufuk.ie." target="_blank" rel="noopener">${WA}Chat on WhatsApp</a><span class="mail">hello@ufuk.ie</span></div>
  ${igBlock()}
  <div class="base"><span>Ufuk Karakuş · Designer and developer · Ireland</span><span>© 2026 ufuk.ie</span></div>
</footer></div>`;

/* ---------- media ---------- */
function copyMedia(d) {
  const slug = d.slug;
  if (!BOARD_DIR[slug]) return 0;                    /* pages made straight into site/img/d/<slug>, with no board folder */
  const srcDir = path.join(BOARD, BOARD_DIR[slug]), dest = path.join(MEDIA, slug);
  if (!fs.existsSync(srcDir)) return 0;
  const files = new Set();
  const add = (s) => { if (s.awaits && !have(slug, s.img)) return; files.add(s.vid || s.img); if (s.poster) files.add(s.poster); };
  d.cover.screens.forEach(add);
  d.sections.forEach((sec) => sec.blocks.forEach((b) => b.screens.forEach(add)));
  let n = 0;
  fs.mkdirSync(dest, { recursive: true });
  const put = (from, to) => {
    if (!fs.existsSync(from)) return;
    if (fs.existsSync(to) && fs.readFileSync(from).equals(fs.readFileSync(to))) return;
    fs.copyFileSync(from, to); n++;
  };
  for (const f of files) {
    put(path.join(srcDir, f), path.join(dest, f));   /* a file the boards do not have (a newly sent screen) stays as it is */
  }
  put(path.join(BOARD, CARD_SRC[slug]), path.join(dest, 'card.jpg'));   /* the picture the previous page's "Next project" uses */
  return n;
}
function checkMedia(d) {
  const there = isThere(d.slug), missing = [];
  const need = (s) => { if (!there(s)) return; for (const f of [s.vid || s.img, s.poster]) if (f && !have(d.slug, f)) missing.push(f); };
  d.cover.screens.forEach(need);
  d.sections.forEach((sec) => sec.blocks.forEach((b) => b.screens.forEach(need)));
  if (!have(d.slug, 'card.jpg')) missing.push('card.jpg');
  if (missing.length) throw new Error(`${d.slug}: missing media ${[...new Set(missing)].join(', ')}`);
  /* the other way round: nothing in the media folder that no screen uses (card.jpg belongs to the previous page's "Next project") */
  const used = new Set(['card.jpg']);
  const mark = (s) => { used.add(s.vid || s.img); if (s.poster) used.add(s.poster); };
  d.cover.screens.forEach(mark);
  d.sections.forEach((sec) => sec.blocks.forEach((b) => b.screens.forEach(mark)));
  const unused = fs.readdirSync(path.join(MEDIA, d.slug)).filter((f) => !used.has(f) && !f.startsWith('.'));
  if (unused.length) throw new Error(`${d.slug}: media nobody uses: ${unused.join(', ')}`);
}

fs.mkdirSync(OUT, { recursive: true });
for (const d of APPS) {
  const copied = copyMedia(d);
  checkMedia(d);
  const html = page(d);
  fs.writeFileSync(path.join(OUT, d.slug + '.html'), seoize(html, d.slug + '.html'));
  const waiting = d.sections.flatMap((s) => s.blocks).flatMap((b) => b.screens).filter((s) => s.awaits);
  const shown = waiting.filter((s) => have(d.slug, s.img)).length;
  console.log(`built ${d.slug}${copied ? ` (copied ${copied} media files)` : ''}: ${waiting.length - shown} of ${waiting.length} waiting screens left out`);
}
