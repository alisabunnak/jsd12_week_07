// ---- YouTube Background Music ----
const musicBtn = document.getElementById('musicBtn');
const musicIcon = document.getElementById('musicIcon');
let ytPlayer;
let musicMuted = false;
let musicStarted = false;

function onYouTubeIframeAPIReady() {
  ytPlayer = new YT.Player('yt-player', {
    height: '0',
    width: '0',
    videoId: 'Tj1z29uxmhY',
    playerVars: {
      listType: 'playlist',
      list: 'PL1dwcP10l0fTapvSjflqkXhvkLzju1coW',
      index: 4,
      autoplay: 0,
      loop: 1,
      controls: 0,
    },
    events: {
      onReady: (e) => {
        e.target.setVolume(50);
      },
    },
  });
}

function startMusic() {
  if (!musicStarted && ytPlayer && ytPlayer.playVideo) {
    ytPlayer.playVideo();
    musicStarted = true;
  }
}

musicBtn.addEventListener('click', () => {
  if (!musicStarted) {
    startMusic();
    musicMuted = false;
  } else if (musicMuted) {
    ytPlayer.unMute();
    ytPlayer.setVolume(50);
    musicMuted = false;
  } else {
    ytPlayer.mute();
    musicMuted = true;
  }
  musicIcon.textContent = musicMuted ? '♪̶' : '♪';
  musicBtn.classList.toggle('muted', musicMuted);
});
// ----------------------------------

const scoreDisplay = document.getElementById('scoreDisplay');
const bowlBtn = document.getElementById('bowlBtn');
const rippleRing = document.getElementById('rippleRing');
const toast = document.getElementById('toast');
const bowlSvg = document.querySelector('.bowl-svg');

// Draw matcha swirl inside SVG
bowlSvg.innerHTML = `
  <circle cx="90" cy="90" r="46" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
  <circle cx="90" cy="90" r="30" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1.5"/>
  <path d="M90 52 Q110 70 90 90 Q70 110 90 128"
    fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="3"
    stroke-linecap="round"/>
  <circle cx="90" cy="90" r="6" fill="rgba(255,255,255,0.2)"/>
`;

const milestones = [
  {
    target: 100,
    bar: document.getElementById('bar100'),
    badge: document.getElementById('badge100'),
    el: document.getElementById('m100'),
    label: '🍵 Hot Green Tea ปลดล็อคแล้ว!',
    unlocked: false,
  },
  {
    target: 300,
    bar: document.getElementById('bar300'),
    badge: document.getElementById('badge300'),
    el: document.getElementById('m300'),
    label: '🧊🍵 Iced Green Tea ปลดล็อคแล้ว!',
    unlocked: false,
  },
  {
    target: 500,
    bar: document.getElementById('bar500'),
    badge: document.getElementById('badge500'),
    el: document.getElementById('m500'),
    label: '🍰🍵 Matcha Cake ปลดล็อคแล้ว!',
    unlocked: false,
  },
];

let score = 0;
let toastTimeout;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

function spawnFloat(x, y) {
  const el = document.createElement('div');
  el.className = 'float-plus';
  el.textContent = '+1';
  el.style.left = `${x}px`;
  el.style.top = `${y - 10}px`;
  document.body.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

function bumpScore() {
  scoreDisplay.classList.remove('bump');
  void scoreDisplay.offsetWidth;
  scoreDisplay.classList.add('bump');
  scoreDisplay.addEventListener('transitionend', () => {
    scoreDisplay.classList.remove('bump');
  }, { once: true });
}

function triggerRipple() {
  rippleRing.classList.remove('animate');
  void rippleRing.offsetWidth;
  rippleRing.classList.add('animate');
}

function updateMilestones() {
  milestones.forEach((m) => {
    const pct = Math.min((score / m.target) * 100, 100);
    m.bar.style.width = `${pct}%`;
    m.badge.textContent = `${Math.min(score, m.target)}/${m.target}`;

    if (score >= m.target && !m.unlocked) {
      m.unlocked = true;
      m.el.classList.add('unlocked');
      showToast(m.label);
    }
  });
}

document.getElementById('resetBtn').addEventListener('click', () => {
  score = 0;
  scoreDisplay.textContent = 0;

  milestones.forEach((m) => {
    m.unlocked = false;
    m.el.classList.remove('unlocked');
    m.bar.style.width = '0%';
    m.badge.textContent = `0/${m.target}`;
  });

  const btn = document.getElementById('resetBtn');
  btn.classList.add('spin');
  btn.addEventListener('transitionend', () => btn.classList.remove('spin'), { once: true });
});

bowlBtn.addEventListener('click', (e) => {
  score++;
  scoreDisplay.textContent = score;
  startMusic();
  triggerRipple();
  bumpScore();
  spawnFloat(e.clientX, e.clientY);
  updateMilestones();
});
