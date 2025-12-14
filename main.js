/* ----------------------------------------------------------------------------
 * File:     PhasePortraitWeb/main.js
 * Authors:  SrAqua
 * ------------------------------------------------------------------------- */

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const slider = document.getElementById("alpha");
const alphaValue = document.getElementById("alpha-value");

let alpha = parseFloat(slider.value);

// --- Parâmetros do plano ---
const scale = 100;
const xmin = -2, xmax = 2;
const ymin = -2, ymax = 2;
const step = 0.4;

// --- Sistema de EDOs ---
function vectorField(x, y) {
  const dx = -y + alpha * x * (1 - x*x - y*y);
  const dy =  x + alpha * y * (1 - x*x - y*y);
  return [dx, dy];
}

// --- Conversão coordenadas ---
function toCanvasX(x) {
  return canvas.width / 2 + scale * x;
}

function toCanvasY(y) {
  return canvas.height / 2 - scale * y;
}

// --- Desenho ---
function drawArrow(x, y) {
  const [dx, dy] = vectorField(x, y);
  const norm = Math.hypot(dx, dy) || 1;

  const len = 0.25;
  const ux = dx / norm;
  const uy = dy / norm;

  const x0 = toCanvasX(x);
  const y0 = toCanvasY(y);
  const x1 = toCanvasX(x + len * ux);
  const y1 = toCanvasY(y + len * uy);

  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function drawAxes() {
  ctx.strokeStyle = "#aaa";
  ctx.lineWidth = 1;

  ctx.beginPath();
  ctx.moveTo(0, canvas.height / 2);
  ctx.lineTo(canvas.width, canvas.height / 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height);
  ctx.stroke();
}

function drawField() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawAxes();

  ctx.strokeStyle = "#000";
  ctx.lineWidth = 1;

  for (let x = xmin; x <= xmax; x += step) {
    for (let y = ymin; y <= ymax; y += step) {
      drawArrow(x, y);
    }
  }
}

// --- Interação ---
slider.addEventListener("input", () => {
  alpha = parseFloat(slider.value);
  alphaValue.textContent = alpha.toFixed(1);
  drawField();
});

// --- Inicialização ---
drawField();
