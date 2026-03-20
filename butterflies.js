// =============================================
//  butterflies.js — Mariposas animadas en CSS
//  Agregar: <script src="butterflies.js"></script>
//  al final del <body> en flower.html
// =============================================

(function () {
  // ---- Estilos de mariposas ----
  const style = document.createElement("style");
  style.textContent = `
    .butterfly-container {
      position: fixed;
      top: 0; left: 0;
      width: 100%; height: 100%;
      pointer-events: none;
      z-index: 5;
      overflow: hidden;
    }

    .butterfly {
      position: absolute;
      width: 30px;
      height: 30px;
      animation: butterflyFly linear infinite;
    }

    /* Cuerpo */
    .butterfly__body {
      position: absolute;
      left: 50%;
      top: 35%;
      transform: translateX(-50%);
      width: 3px;
      height: 14px;
      background: linear-gradient(to bottom, #f9d9a8, #c9a96e);
      border-radius: 50%;
      z-index: 2;
    }

    /* Alas superiores */
    .butterfly__wing-top-left,
    .butterfly__wing-top-right {
      position: absolute;
      top: 20%;
      width: 14px;
      height: 12px;
      border-radius: 50% 10% 10% 50%;
      animation: wingFlapTop 0.3s ease-in-out infinite alternate;
      transform-origin: right center;
    }
    .butterfly__wing-top-left {
      left: 2px;
      background: radial-gradient(ellipse at 60% 40%, rgba(249,217,168,0.85), rgba(200,160,80,0.5));
      border: 0.5px solid rgba(249,217,168,0.4);
    }
    .butterfly__wing-top-right {
      right: 2px;
      border-radius: 10% 50% 50% 10%;
      background: radial-gradient(ellipse at 40% 40%, rgba(249,217,168,0.85), rgba(200,160,80,0.5));
      border: 0.5px solid rgba(249,217,168,0.4);
      transform-origin: left center;
      animation-name: wingFlapTopRight;
    }

    /* Alas inferiores */
    .butterfly__wing-bot-left,
    .butterfly__wing-bot-right {
      position: absolute;
      top: 50%;
      width: 11px;
      height: 10px;
      border-radius: 50% 10% 50% 50%;
      animation: wingFlapBot 0.3s ease-in-out infinite alternate;
      transform-origin: right center;
      opacity: 0.75;
    }
    .butterfly__wing-bot-left {
      left: 4px;
      background: radial-gradient(ellipse at 60% 50%, rgba(57,198,214,0.6), rgba(20,117,122,0.4));
    }
    .butterfly__wing-bot-right {
      right: 4px;
      border-radius: 10% 50% 50% 50%;
      background: radial-gradient(ellipse at 40% 50%, rgba(57,198,214,0.6), rgba(20,117,122,0.4));
      transform-origin: left center;
      animation-name: wingFlapBotRight;
    }

    @keyframes wingFlapTop {
      from { transform: rotateY(0deg) scaleX(1); }
      to   { transform: rotateY(70deg) scaleX(0.6); }
    }
    @keyframes wingFlapTopRight {
      from { transform: rotateY(0deg) scaleX(1); }
      to   { transform: rotateY(-70deg) scaleX(0.6); }
    }
    @keyframes wingFlapBot {
      from { transform: rotateY(0deg) scaleX(1); }
      to   { transform: rotateY(60deg) scaleX(0.5); }
    }
    @keyframes wingFlapBotRight {
      from { transform: rotateY(0deg) scaleX(1); }
      to   { transform: rotateY(-60deg) scaleX(0.5); }
    }

    @keyframes butterflyFly {
      0%   { transform: translate(0, 0) rotate(0deg); }
      20%  { transform: translate(8vw, -6vh) rotate(5deg); }
      40%  { transform: translate(16vw, 2vh) rotate(-4deg); }
      60%  { transform: translate(24vw, -8vh) rotate(6deg); }
      80%  { transform: translate(32vw, 1vh) rotate(-3deg); }
      100% { transform: translate(40vw, -4vh) rotate(0deg); }
    }

    /* Variantes de velocidad de aleteo para naturalidad */
    .butterfly--fast .butterfly__wing-top-left,
    .butterfly--fast .butterfly__wing-top-right,
    .butterfly--fast .butterfly__wing-bot-left,
    .butterfly--fast .butterfly__wing-bot-right {
      animation-duration: 0.18s;
    }
    .butterfly--slow .butterfly__wing-top-left,
    .butterfly--slow .butterfly__wing-top-right,
    .butterfly--slow .butterfly__wing-bot-left,
    .butterfly--slow .butterfly__wing-bot-right {
      animation-duration: 0.45s;
    }
  `;
  document.head.appendChild(style);

  // ---- Crear contenedor ----
  const container = document.createElement("div");
  container.className = "butterfly-container";
  document.body.appendChild(container);

  // ---- Función para crear una mariposa ----
  function createButterfly() {
    const b = document.createElement("div");
    const speeds = ["", "--fast", "--slow"];
    const speedClass = speeds[Math.floor(Math.random() * speeds.length)];
    b.className = `butterfly butterfly${speedClass}`;

    // Posición inicial aleatoria en el lado izquierdo o dentro de la pantalla
    const startX = Math.random() * 60; // % del viewport
    const startY = 10 + Math.random() * 70; // % del viewport
    b.style.left = startX + "vw";
    b.style.top = startY + "vh";

    // Tamaño variado
    const scale = 0.6 + Math.random() * 0.8;
    b.style.transform = `scale(${scale})`;

    // Duración y delay del vuelo
    const flyDuration = 12 + Math.random() * 20; // entre 12s y 32s
    const flyDelay = Math.random() * 15;
    b.style.animationDuration = flyDuration + "s";
    b.style.animationDelay = flyDelay + "s";
    b.style.opacity = 0.5 + Math.random() * 0.5;

    b.innerHTML = `
      <div class="butterfly__wing-top-left"></div>
      <div class="butterfly__wing-top-right"></div>
      <div class="butterfly__wing-bot-left"></div>
      <div class="butterfly__wing-bot-right"></div>
      <div class="butterfly__body"></div>
    `;

    container.appendChild(b);

    // Cuando termina el vuelo, reposicionar
    const totalTime = (flyDuration + flyDelay) * 1000;
    setTimeout(() => {
      if (b.parentNode) b.parentNode.removeChild(b);
      createButterfly();
    }, totalTime + 500);
  }

  // ---- Crear 6 mariposas ----
  const BUTTERFLY_COUNT = 6;
  for (let i = 0; i < BUTTERFLY_COUNT; i++) {
    // Escalonar la creación inicial
    setTimeout(createButterfly, i * 1800);
  }
})();