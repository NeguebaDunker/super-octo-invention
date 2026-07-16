/* ============================================================
   CONFIGURAÇÃO — edite apenas aqui para personalizar a carta
   ============================================================ */
const CONFIG = {
  titulo: "Nosso Amor ❤️",
  nome: "Yan Miguel, ou melhor Seu Pretinhoo",
  destinatario: "Para a pessoa mais especial da minha vida",
  data: "2026-06-16", // formato AAAA-MM-DD — data de início a ser contada
  hora: "17:43", // formato HH:MM — hora de início a ser contada
  mensagem:
`Meu amor,

Existem palavras que jamais serão suficientes para explicar o tamanho do que você representa para mim. Ainda que eu passasse uma vida inteira escrevendo sobre você, acredito que nunca conseguiria traduzir completamente tudo o que sinto quando olho para você. 

Desde o dia em que conheci, algo dentro de mim mudou para sempre. Os dias passaram a ter mais significado e até os momentos mais simples se transformaram em lembranças que quero guardar para o resto da minha existência. Cada sorriso seu, cada abraço, cada conversa, cada olhar que vc me dar com esses olhinhos lindos me faz querer me tromar uma pessoa cada vez melhor. 

Você chegou de um jeito tão especial , e no começo meio grossa, fez da minha felicidade um lugar onde seu nome sempre está presente. É incrível como sua presença consegue trazer paz aos dias difíceis. 

Esta carta é apenas uma pequena parte de tudo aquilo que mora no meu coração. Nenhuma folha, nenhuma tinta e nenhuma palavra seriam capazes de conter a imensidão do amor, da admiração e da gratidão que sinto por você.

Enquanto o tempo passar, quero continuar escolhendo você todos os dias. Quero estar presente nos seus melhores momentos, e nos difíceis também e lembrar constantemente o quanto você é especial para mim. 

Eu amo você hoje, amanhã e em todos os dias que ainda teremos a felicidade de viver juntos. ❤️
`,
  assinatura: "Com todo o meu amor,.",
  musica: "musica.mp3" // caminho para o arquivo de áudio (opcional)
};

/* ============================================================
   PREENCHIMENTO AUTOMÁTICO DOS TEXTOS
   ============================================================ */
document.getElementById("titulo").textContent = CONFIG.titulo;
document.getElementById("destinatario").textContent = CONFIG.destinatario;
document.getElementById("assinatura").textContent =
  CONFIG.assinatura + (CONFIG.nome ? " — " + CONFIG.nome : "");

const dateLabelEl = document.getElementById("dateLabel");
const startDate = new Date(`${CONFIG.data}T${CONFIG.hora || "00:00"}:00`);

if (!isNaN(startDate.getTime())) {
  const formattedDate = startDate.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
  const formattedTime = startDate.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
  });
  dateLabelEl.textContent = `desde ${formattedDate} às ${formattedTime}`;
} else {
  dateLabelEl.textContent = "";
}

/* ============================================================
   CONTADOR DE TEMPO (dias, horas, minutos, segundos)
   ============================================================ */
const elDias = document.getElementById("numDias");
const elHoras = document.getElementById("numHoras");
const elMinutos = document.getElementById("numMinutos");
const elSegundos = document.getElementById("numSegundos");

function pad(n) {
  return String(n).padStart(2, "0");
}

function updateCounter() {
  if (isNaN(startDate.getTime())) return;

  const now = new Date();
  if (now < startDate) {
    elDias.textContent = "0";
    elHoras.textContent = "00";
    elMinutos.textContent = "00";
    elSegundos.textContent = "00";
    return;
  }

  let remainderMs = now - startDate;

  const msPerDay = 24 * 60 * 60 * 1000;
  const days = Math.floor(remainderMs / msPerDay);
  remainderMs -= days * msPerDay;

  const msPerHour = 60 * 60 * 1000;
  const hours = Math.floor(remainderMs / msPerHour);
  remainderMs -= hours * msPerHour;

  const msPerMinute = 60 * 1000;
  const minutes = Math.floor(remainderMs / msPerMinute);
  remainderMs -= minutes * msPerMinute;

  const seconds = Math.floor(remainderMs / 1000);

  elDias.textContent = days;
  elHoras.textContent = pad(hours);
  elMinutos.textContent = pad(minutes);
  elSegundos.textContent = pad(seconds);
}

updateCounter();
setInterval(updateCounter, 1000);

/* ============================================================
   EFEITO DE DIGITAÇÃO
   ============================================================ */
const messageEl = document.getElementById("mensagem");
const caretEl = document.getElementById("caret");
const signatureEl = document.getElementById("assinatura");
const counterEl = document.getElementById("counter");
const captionEl = document.querySelector(".counter-caption");

const fullText = CONFIG.mensagem.trim();
let charIndex = 0;

function typeWriter() {
  if (charIndex <= fullText.length) {
    messageEl.textContent = fullText.slice(0, charIndex);
    charIndex++;

    const currentChar = fullText[charIndex - 1];
    let delay = 22 + Math.random() * 18;
    if (currentChar === "," ) delay += 120;
    if (currentChar === "." || currentChar === "\n") delay += 260;

    setTimeout(typeWriter, delay);
  } else {
    caretEl.classList.add("done");
    revealFooter();
  }
}

function revealFooter() {
  setTimeout(() => signatureEl.classList.add("visible"), 150);
  setTimeout(() => counterEl.classList.add("visible"), 500);
  setTimeout(() => captionEl.classList.add("visible"), 850);
}

setTimeout(typeWriter, 900);

/* ============================================================
   ÁRVORE DO AMOR — o tronco se desenha e corações voam de
   todas as direções até se agruparem formando a copa em
   forma de coração (inspirado no vídeo de referência)
   ============================================================ */
const treeField = document.getElementById("treeField");
const svgNS = "http://www.w3.org/2000/svg";

function heartPoint(t) {
  // equação paramétrica clássica do coração
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);
  return { x, y };
}

function buildTree() {
  treeField.innerHTML = "";
  const rect = treeField.getBoundingClientRect();
  const W = rect.width || 560;
  const H = rect.height || 380;

  const baseX = W / 2;
  const bottomY = H * 0.99;
  const forkY = H * 0.46;
  const canopyCenterX = W / 2;
  const canopyCenterY = H * 0.3;

  /* ---------- tronco (SVG que se desenha sozinho) ---------- */
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("class", "trunk-svg");
  svg.innerHTML = `
    <defs>
      <linearGradient id="trunkGrad" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#7d5228"/>
        <stop offset="55%" stop-color="#cfa968"/>
        <stop offset="100%" stop-color="#f3dba0"/>
      </linearGradient>
      <filter id="trunkGlow" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
  `;

  const trunkPath = `M ${baseX} ${bottomY} C ${baseX - 7} ${H * 0.8} ${baseX + 6} ${H * 0.62} ${baseX} ${forkY}`;
  const branchLeftPath = `M ${baseX} ${forkY} C ${baseX - 26} ${forkY - 16} ${baseX - 46} ${forkY - 28} ${canopyCenterX - W * 0.16} ${forkY - 44}`;
  const branchRightPath = `M ${baseX} ${forkY} C ${baseX + 26} ${forkY - 16} ${baseX + 46} ${forkY - 28} ${canopyCenterX + W * 0.16} ${forkY - 44}`;
  const twigPath = `M ${baseX} ${forkY} C ${baseX - 3} ${forkY - 22} ${baseX + 3} ${forkY - 40} ${baseX} ${forkY - 56}`;

  const branchSpecs = [
    { d: trunkPath, w: Math.max(4.5, W * 0.019), delay: 0, dur: 1.15 },
    { d: branchLeftPath, w: Math.max(2.4, W * 0.009), delay: 0.85, dur: 0.65 },
    { d: branchRightPath, w: Math.max(2.4, W * 0.009), delay: 0.95, dur: 0.65 },
    { d: twigPath, w: Math.max(2, W * 0.007), delay: 1.0, dur: 0.55 }
  ];

  branchSpecs.forEach((spec) => {
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", spec.d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "url(#trunkGrad)");
    path.setAttribute("stroke-width", spec.w);
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("filter", "url(#trunkGlow)");
    svg.appendChild(path);

    const length = path.getTotalLength();
    path.style.strokeDasharray = String(length);
    path.style.strokeDashoffset = String(length);
    path.style.transition = `stroke-dashoffset ${spec.dur}s cubic-bezier(.3,.7,.2,1) ${spec.delay}s`;

    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        path.style.strokeDashoffset = "0";
      })
    );
  });

  treeField.appendChild(svg);

  /* ---------- faíscas subindo pelo tronco ---------- */
  for (let i = 0; i < 9; i++) {
    const spark = document.createElement("span");
    spark.className = "spark";
    const sx = baseX + (Math.random() - 0.5) * W * 0.05;
    const sy = bottomY - Math.random() * (bottomY - forkY);
    const rise = 90 + Math.random() * 90;
    spark.style.left = sx.toFixed(1) + "px";
    spark.style.top = sy.toFixed(1) + "px";
    spark.style.setProperty("--sx", ((Math.random() - 0.5) * 20).toFixed(1) + "px");
    spark.style.setProperty("--sy", (-rise).toFixed(1) + "px");
    spark.style.animationDelay = (Math.random() * 3.2).toFixed(2) + "s";
    spark.style.animationDuration = (2.6 + Math.random() * 1.6).toFixed(2) + "s";
    treeField.appendChild(spark);
  }

  /* ---------- copa: corações voando de todas as direções ---------- */
  const scale = Math.min(W / 32, H / 42);
  const palette = ["var(--rose)", "var(--rose-deep)", "var(--gold-soft)", "#fbe4e8"];
  const totalPoints = W < 420 ? 220 : 320;
  const treeStartDelay = 1.55; // momento em que os corações começam a chegar

  for (let i = 0; i < totalPoints; i++) {
    const t = Math.random() * Math.PI * 2;
    const p = heartPoint(t);

    // raiz quadrada para distribuir a densidade de forma uniforme pela área
    // (não só pelo contorno), preenchendo o coração por dentro também
    const r = Math.sqrt(Math.random());

    const finalX = canopyCenterX + p.x * scale * r;
    const finalY = canopyCenterY - p.y * scale * r;

    // ponto de partida espalhado ao redor do campo, simulando a chegada em voo
    const angle = Math.random() * Math.PI * 2;
    const dist = W * 0.5 + Math.random() * W * 0.4;
    const startX = canopyCenterX + Math.cos(angle) * dist;
    const startY = canopyCenterY + Math.sin(angle) * dist * (H / W) * 0.9;

    const startRot = -60 + Math.random() * 120;
    const finalRot = -12 + Math.random() * 24;

    const wrap = document.createElement("span");
    wrap.className = "petal-wrap";
    wrap.style.transform = `translate(${startX.toFixed(1)}px, ${startY.toFixed(1)}px) scale(0.25) rotate(${startRot.toFixed(0)}deg)`;
    wrap.style.opacity = "0";

    const flightDelay = treeStartDelay + Math.random() * 0.9 + i * 0.0035;
    const flightDur = 1.0 + Math.random() * 0.55;
    wrap.style.transition = `transform ${flightDur}s cubic-bezier(.16,.72,.2,1) ${flightDelay}s, opacity ${(flightDur * 0.55).toFixed(2)}s ease ${flightDelay}s`;

    const inner = document.createElement("span");
    const isHeart = Math.random() > 0.4;
    inner.className = "petal " + (isHeart ? "shape-heart" : "shape-petal");
    const size = 5 + Math.random() * 6.5;
    const color = palette[Math.floor(Math.random() * palette.length)];
    const floatDur = 3.6 + Math.random() * 2.6;
    const floatDelay = Math.random() * 2;
    inner.style.setProperty("--s", size.toFixed(1) + "px");
    inner.style.setProperty("--c", color);
    inner.style.setProperty("--dur", floatDur.toFixed(2) + "s");
    inner.style.setProperty("--fdelay", floatDelay.toFixed(2) + "s");

    wrap.appendChild(inner);
    treeField.appendChild(wrap);

    const finalOpacity = (0.7 + Math.random() * 0.28).toFixed(2);

    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        wrap.style.transform = `translate(${finalX.toFixed(1)}px, ${finalY.toFixed(1)}px) scale(1) rotate(${finalRot.toFixed(0)}deg)`;
        wrap.style.opacity = finalOpacity;
      })
    );

    setTimeout(() => {
      inner.classList.add("floating");
    }, (flightDelay + flightDur) * 1000);
  }

  // brilho suave atrás da copa para dar profundidade
  const glow = document.createElement("span");
  glow.style.cssText = `
    position:absolute; left:${canopyCenterX}px; top:${canopyCenterY}px;
    width:${(W * 0.62).toFixed(0)}px; height:${(W * 0.5).toFixed(0)}px;
    transform:translate(-50%,-50%);
    background: radial-gradient(circle, rgba(230,167,176,0.32), transparent 70%);
    filter: blur(20px);
    pointer-events:none;
    opacity: 0;
    transition: opacity 1.4s ease ${treeStartDelay}s;
  `;
  treeField.appendChild(glow);
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      glow.style.opacity = "1";
    })
  );
}

buildTree();
window.addEventListener("resize", () => {
  clearTimeout(window.__treeResizeTimer);
  window.__treeResizeTimer = setTimeout(buildTree, 250);
});

/* ============================================================
   CÉU ESTRELADO (canvas com partículas)
   ============================================================ */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
let width, height;

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  const count = Math.floor((width * height) / 9000);
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.3 + 0.2,
    baseAlpha: Math.random() * 0.6 + 0.2,
    twinkleSpeed: Math.random() * 0.02 + 0.005,
    phase: Math.random() * Math.PI * 2,
    driftX: (Math.random() - 0.5) * 0.03,
    driftY: (Math.random() - 0.5) * 0.03
  }));
}

function drawStars(time) {
  ctx.clearRect(0, 0, width, height);
  for (const s of stars) {
    s.phase += s.twinkleSpeed;
    const alpha = s.baseAlpha * (0.6 + 0.4 * Math.sin(s.phase));

    s.x += s.driftX;
    s.y += s.driftY;
    if (s.x < 0) s.x = width;
    if (s.x > width) s.x = 0;
    if (s.y < 0) s.y = height;
    if (s.y > height) s.y = 0;

    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(246, 239, 230, ${alpha.toFixed(2)})`;
    ctx.fill();
  }
  requestAnimationFrame(drawStars);
}

resizeCanvas();
requestAnimationFrame(drawStars);
window.addEventListener("resize", resizeCanvas);

/* ============================================================
   MÚSICA DE FUNDO
   ============================================================ */
const musicBtn = document.getElementById("musicBtn");
const musicIcon = document.getElementById("musicIcon");
const audio = document.getElementById("bgMusic");

if (CONFIG.musica) {
  audio.src = CONFIG.musica;
}

let isPlaying = false;

musicBtn.addEventListener("click", () => {
  if (!CONFIG.musica) return;

  if (isPlaying) {
    audio.pause();
    musicIcon.textContent = "♪";
    musicBtn.classList.remove("playing");
    musicBtn.setAttribute("aria-label", "Tocar música");
  } else {
    audio.play().catch(() => {
      // reprodução pode falhar até haver arquivo válido ou interação prévia
    });
    musicIcon.textContent = "❚❚";
    musicBtn.classList.add("playing");
    musicBtn.setAttribute("aria-label", "Pausar música");
  }
  isPlaying = !isPlaying;
});
