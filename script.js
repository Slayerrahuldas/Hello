// Optional: Add your WhatsApp number with country code (e.g. "919876543210")
// if you want her phone to open WhatsApp directly when she taps Share.
const YOUR_WHATSAPP_NUMBER = "";
let isOpening = false;

/* ---- Floral garland around the envelope ---- */
const BLOOMS = [
  ['leaf',-30,2,44,-35,'#6f8f6a'],['leaf',-8,-26,40,20,'#7a9a72'],['leaf',-34,44,42,-80,'#628062'],
  ['blossom',-30,-30,70,-12,'#f4a9bc'],['blossom',26,-34,42,18,'#fbd3dc'],['blossom',-38,24,44,30,'#e98aa6'],
  ['leaf',262,170,46,-150,'#6f8f6a'],['leaf',300,134,40,-110,'#7a9a72'],['leaf',228,188,40,160,'#628062'],
  ['blossom',256,148,72,14,'#f4a9bc'],['blossom',212,172,44,-20,'#fbd3dc'],['blossom',298,112,42,40,'#e98aa6'],
  ['blossom',284,-18,34,10,'#fbd3dc'],['blossom',-16,172,36,-8,'#f4a9bc']
];
/* ---- Full wreath printed around the seal. It is one layer hinged on the same
   edge as the flap, so it swings open with the flap; the seal sits above it. ---- */
const wreath = document.getElementById('wreath');
function printMotif(t, cx, cy, sz, rot, color, delay) {
  const n = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  n.setAttribute('class', 'print');
  n.setAttribute('viewBox', '0 0 100 100');
  n.style.cssText = `left:${(cx - sz / 2).toFixed(1)}px;top:${(cy - sz / 2).toFixed(1)}px;width:${sz}px;height:${sz}px;color:${color};--r:${rot.toFixed(0)}deg;animation-delay:${delay.toFixed(2)}s`;
  n.innerHTML = `<use href="#${t}"/>`;
  wreath.appendChild(n);
}
const WN = 10;                                   // blossoms in the ring
for (let k = 0; k < WN; k++) {                   // leaves first (they sit underneath)
  const b = (k + 0.5) * 2 * Math.PI / WN - Math.PI / 2;
  printMotif('leaf', 160 + Math.cos(b) * 57, 117 + Math.sin(b) * 57, 24, b * 57.3, '#93ac8c', 0.55 + k * 0.07);
}
for (let k = 0; k < WN; k++) {                   // blossoms, clockwise from the top
  const a = k * 2 * Math.PI / WN - Math.PI / 2;
  printMotif('blossom', 160 + Math.cos(a) * 55, 117 + Math.sin(a) * 55, k % 2 ? 28 : 33, k * 36, k % 2 ? '#f3c6d2' : '#eaa6b8', 0.5 + k * 0.07);
}
const florals = document.getElementById('florals');
BLOOMS.forEach(([t, x, y, sz, r, c], i) => {
  const n = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  n.setAttribute('class', 'bloom');
  n.setAttribute('viewBox', '0 0 100 100');
  n.style.cssText = `left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;color:${c};--r:${r}deg;animation-delay:${(0.3 + i * 0.08).toFixed(2)}s`;
  n.innerHTML = `<use href="#${t}"/>`;
  florals.appendChild(n);
});

/* ---- Drifting petals ---- */
const PETAL_COLORS = [['#ffd9e2','#f4a3b8'],['#fbc4d2','#e48aa4'],['#fff0f3','#f7b9c8'],['#f6b2c4','#d9708f']];
const petalLayer = document.getElementById('petals');
const petalCount = innerWidth < 500 ? 16 : 26;
for (let i = 0; i < petalCount; i++) {
  const p = document.createElement('i'), c = PETAL_COLORS[i % 4];
  p.className = 'petal';
  p.style.cssText = `left:${Math.random() * 100}%;--s:${(9 + Math.random() * 13).toFixed(1)}px;--c1:${c[0]};--c2:${c[1]};--d:${(11 + Math.random() * 10).toFixed(1)}s;--dl:${(-Math.random() * 20).toFixed(1)}s;--dx:${((Math.random() - 0.5) * 160).toFixed(0)}px`;
  petalLayer.appendChild(p);
}

/* ---- Petal burst when the flap opens ---- */
function burstPetals() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = document.getElementById('sealContainer').getBoundingClientRect();
  const ox = r.left + r.width / 2, oy = r.top + r.height / 2;
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('i'), c = PETAL_COLORS[i % 4], sz = 10 + Math.random() * 12;
    p.className = 'petal';
    p.style.cssText = `position:fixed;left:${ox}px;top:${oy}px;width:${sz}px;height:${sz * 1.25}px;background:linear-gradient(135deg,${c[0]},${c[1]});animation:none;z-index:9`;
    document.body.appendChild(p);
    const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 150;
    const x = Math.cos(a) * d, y = Math.sin(a) * d - 60;
    p.animate([
      { transform: 'translate(0,0) scale(.3) rotate(0deg)', opacity: 0 },
      { transform: `translate(${x}px,${y}px) scale(1) rotate(${Math.random() * 200}deg)`, opacity: 1, offset: 0.35 },
      { transform: `translate(${x * 1.2}px,${y + 260}px) rotate(${Math.random() * 500}deg)`, opacity: 0 }
    ], { duration: 2600 + Math.random() * 1200, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }).onfinish = () => p.remove();
  }
}

function openLetter() {
  if (isOpening) return;
  isOpening = true;

  const envelope = document.getElementById('envelope');
  const sealContainer = document.getElementById('sealContainer');
  const tapHint = document.getElementById('tapHint');
  const letterCard = document.getElementById('letterCard');

  const pieceBR = document.getElementById('pieceBR');
  const pieceBL = document.getElementById('pieceBL');
  const pieceTR = document.getElementById('pieceTR');
  const pieceTL = document.getElementById('pieceTL');

  tapHint.style.opacity = '0';

  sealContainer.classList.add('show-cracks');

  setTimeout(() => {
    sealContainer.classList.add('hide-cracks');
    pieceBR.classList.add('drop');
  }, 950);

  setTimeout(() => {
    pieceBL.classList.add('drop');
  }, 1500);

  setTimeout(() => {
    pieceTR.classList.add('drop');
  }, 2050);

  setTimeout(() => {
    pieceTL.classList.add('drop');
  }, 2600);

  setTimeout(() => {
    envelope.classList.add('flap-open');
    burstPetals();
  }, 3350);

  setTimeout(() => {
    envelope.classList.add('opened');
  }, 4450);

  setTimeout(() => {
    envelope.style.display = 'none';
    tapHint.style.display = 'none';
    letterCard.classList.add('visible');
    revealLines();
  }, 5250);
}

function revealLines() {
  const lines = document.querySelectorAll('.letter-line');
  lines.forEach((line, index) => {
    setTimeout(() => {
      line.classList.add('show');
    }, 500 + index * 1450);
  });

  setTimeout(() => {
    document.getElementById('replySection').classList.add('show');
  }, 500 + lines.length * 1450);
}

function handleReply() {
  const val = document.getElementById('contactInput').value.trim();
  const feedback = document.getElementById('feedbackMsg');

  if (!val) {
    feedback.style.color = '#8c2d38';
    feedback.textContent = 'Type your handle or number first!';
    return;
  }

  if (navigator.clipboard) {
    navigator.clipboard.writeText(val).catch(() => {});
  }

  if (YOUR_WHATSAPP_NUMBER) {
    const text = encodeURIComponent("Hey Rahul! Saw your note - here is my contact: " + val);
    window.open("https://wa.me/" + YOUR_WHATSAPP_NUMBER + "?text=" + text, "_blank");
  }

  feedback.style.color = '#2e6b4e';
  feedback.textContent = 'Saved! Thanks for making my day.';
}
