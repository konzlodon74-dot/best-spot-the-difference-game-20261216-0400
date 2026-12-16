// Game state and input: clicks on either panel, timer, hearts, hints, score.
// URL params (?level=2&found=3&time=95) seed real state, used for screenshots.
import { LEVELS } from './levels.js';
import { renderScene } from './scene.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
let level, found, hearts, hints, score, combo, timeLeft, timerId, over, lastFindAt;

function fmt(t) { return `${Math.floor(t / 60)}:${String(Math.max(0, t % 60)).padStart(2, '0')}`; }
function toast(msg) {
  const el = $('toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 1800);
}

function startLevel(n, seedFound = 0, seedTime = null, seedScore = 0) {
  level = LEVELS[n - 1];
  found = new Set(level.diffs.slice(0, seedFound).map((d) => d.id));
  hearts = 3; hints = 3; score = seedScore || found.size * 150; combo = 1; over = false;
  timeLeft = seedTime ?? level.time; lastFindAt = Date.now();
  $('stageLeft').innerHTML = renderScene(level, false);
  $('stageRight').innerHTML = renderScene(level, true);
  $('levelName').textContent = `Level ${level.n}: ${level.name}`;
  document.querySelectorAll('.lvl').forEach((b) => b.classList.toggle('active', +b.dataset.level === n));
  $('overlay').hidden = true;
  drawMarkers(); updateHud();
  clearInterval(timerId);
  if (!params.has('found')) timerId = setInterval(tick, 1000);
}
function tick() {
  if (over) return;
  timeLeft--; updateHud();
  if (timeLeft <= 0) endLevel(false, 'The conservatory clock ran out.');
}
function updateHud() {
  const left = level.diffs.length - found.size;
  $('leftNum').textContent = left;
  $('timer').textContent = fmt(timeLeft);
  $('timer').style.color = timeLeft <= 20 ? '#ff7d5c' : '#fff';
  $('score').textContent = score;
  $('combo').textContent = 'x' + combo;
  $('hearts').innerHTML = '&#10084;'.repeat(hearts) + '&#9825;'.repeat(3 - hearts);
  $('hints').textContent = hints;
  $('timefill').style.width = Math.max(0, (timeLeft / level.time) * 100) + '%';
  $('dots').innerHTML = level.diffs.map((d) =>
    `<span class="dot${found.has(d.id) ? ' found' : ''}"></span>`).join('');
}
function markerSvg(d, cls) {
  return `<circle class="${cls}" cx="${d.x}" cy="${d.y}" r="${d.r - 8}"/>`
    + (cls === 'marker' ? `<circle class="markerInner" cx="${d.x}" cy="${d.y}" r="${d.r - 15}"/>`
      + `<circle class="check" cx="${d.x + d.r - 14}" cy="${d.y - d.r + 14}" r="11"/>`
      + `<path d="M${d.x + d.r - 20} ${d.y - d.r + 14} l5 5 l8 -10" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : '');
}
function drawMarkers(hintId = null) {
  document.querySelectorAll('.markers').forEach((g) => {
    g.innerHTML = level.diffs.filter((d) => found.has(d.id)).map((d) => markerSvg(d, 'marker')).join('')
      + (hintId ? markerSvg(level.diffs.find((d) => d.id === hintId), 'hintRing') : '');
  });
}
function endLevel(won, text) {
  over = true; clearInterval(timerId);
  if (won) score += timeLeft * 5 + hearts * 100;
  $('overlayTitle').textContent = won ? (level.n === 3 ? 'Conservatory Mastered!' : 'Level Complete!') : 'Out of Luck';
  $('overlayText').textContent = `${text} Score ${score}.`;
  $('nextBtn').textContent = won && level.n < 3 ? 'Next level' : 'Play again';
  $('overlay').hidden = false; updateHud();
}
function onPanelClick(stage) {
  return (ev) => {
    if (over) return;
    const rect = stage.querySelector('svg').getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * 600;
    const y = ((ev.clientY - rect.top) / rect.height) * 520;
    const hit = level.diffs.find((d) => !found.has(d.id)
      && Math.hypot(x - d.x, y - d.y) <= d.r);
    if (hit) {
      found.add(hit.id);
      combo = Date.now() - lastFindAt < 9000 ? Math.min(5, combo + 1) : 1;
      lastFindAt = Date.now();
      score += 100 * combo;
      drawMarkers(); updateHud();
      toast(`Found: ${hit.label} (+${100 * combo})`);
      if (found.size === level.diffs.length) endLevel(true, `All 9 differences found in ${level.name}.`);
    } else {
      hearts--; combo = 1; timeLeft = Math.max(0, timeLeft - 5);
      stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake');
      document.querySelectorAll('.markers').forEach((g) => {
        g.innerHTML += `<path class="wrongMark" d="M${x - 14} ${y - 14} L${x + 14} ${y + 14} M${x + 14} ${y - 14} L${x - 14} ${y + 14}"/>`;
      });
      setTimeout(() => drawMarkers(), 700);
      updateHud(); toast('Not a difference: heart lost, minus 5 seconds');
      if (hearts <= 0) endLevel(false, 'Three wrong clicks shattered the glass.');
      else if (timeLeft <= 0) endLevel(false, 'The conservatory clock ran out.');
    }
  };
}
function useHint() {
  if (over || hints <= 0) { toast('No hints left'); return; }
  const rest = level.diffs.filter((d) => !found.has(d.id));
  if (!rest.length) return;
  hints--; score = Math.max(0, score - 40);
  drawMarkers(rest[0].id); updateHud();
  toast('Hint: watch the blue ring');
  setTimeout(() => drawMarkers(), 2600);
}
$('stageLeft').addEventListener('click', onPanelClick($('stageLeft')));
$('stageRight').addEventListener('click', onPanelClick($('stageRight')));
$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => startLevel(level.n));
document.querySelectorAll('.lvl').forEach((b) =>
  b.addEventListener('click', () => startLevel(+b.dataset.level)));
$('nextBtn').addEventListener('click', () =>
  startLevel(level.n < 3 && found.size === level.diffs.length ? level.n + 1 : level.n));
addEventListener('keydown', (e) => {
  if (e.key === 'h' || e.key === 'H') useHint();
  else if (e.key === 'r' || e.key === 'R') startLevel(level.n);
  else if (['1', '2', '3'].includes(e.key)) startLevel(+e.key);
});
startLevel(
  Math.min(3, Math.max(1, +(params.get('level') || 1))),
  Math.min(9, Math.max(0, +(params.get('found') || 0))),
  params.has('time') ? +params.get('time') : null,
  +(params.get('score') || 0),
);
