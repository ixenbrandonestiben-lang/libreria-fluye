// Agua interactiva: el mouse hunde el líquido y crea ondas
const lienzo = document.createElement('canvas');
lienzo.setAttribute('aria-hidden', 'true');
document.body.prepend(lienzo);
const ctx = lienzo.getContext('2d');
const ESCALA = 4;
let ancho, alto, imagen, actual, previo;

function medir() {
  ancho = lienzo.width = Math.ceil(innerWidth / ESCALA);
  alto = lienzo.height = Math.ceil(innerHeight / ESCALA);
  imagen = ctx.createImageData(ancho, alto);
  actual = new Float32Array(ancho * alto);
  previo = new Float32Array(ancho * alto);
}

// Hunde un círculo del agua en (x, y)
function hundir(x, y, fuerza) {
  const cx = Math.floor(x / ESCALA), cy = Math.floor(y / ESCALA), r = 4;
  for (let j = -r; j <= r; j++) {
    for (let i = -r; i <= r; i++) {
      const px = cx + i, py = cy + j, d = Math.hypot(i, j);
      if (d < r && px > 0 && py > 0 && px < ancho - 1 && py < alto - 1) {
        actual[py * ancho + px] -= fuerza * (1 - d / r);
      }
    }
  }
}

function dibujar(tiempo) {
  const t = tiempo / 2500, datos = imagen.data;
  // Las ondas se expanden y se apagan poco a poco
  for (let y = 1; y < alto - 1; y++) {
    for (let x = 1; x < ancho - 1; x++) {
      const i = y * ancho + x;
      previo[i] = ((actual[i - 1] + actual[i + 1] + actual[i - ancho] + actual[i + ancho]) / 2 - previo[i]) * 0.97;
    }
  }
  [actual, previo] = [previo, actual];

  for (let y = 0; y < alto; y++) {
    for (let x = 0; x < ancho; x++) {
      const i = y * ancho + x;
      const dx = (actual[i + 1] || 0) - (actual[i - 1] || 0);
      const dy = (actual[i + ancho] || 0) - (actual[i - ancho] || 0);
      // Mezcla de negro y vino que fluye y se deforma con las ondas
      const m = 0.5 + 0.5 * Math.sin((x + dx) * 0.025 + t) * Math.cos((y + dy) * 0.03 - t * 0.7);
      const brillo = Math.max(0, dx + dy) * 4;
      const sombra = Math.min(0, actual[i]) * 1.2;
      const p = i * 4;
      datos[p] = 20 + 90 * m + brillo + sombra;
      datos[p + 1] = 16 + 15 * m + brillo * 0.85 + sombra;
      datos[p + 2] = 18 + 32 * m + brillo * 0.5 + sombra;
      datos[p + 3] = 255;
    }
  }
  ctx.putImageData(imagen, 0, 0);
  requestAnimationFrame(dibujar);
}

addEventListener('resize', medir);
addEventListener('pointermove', e => hundir(e.clientX, e.clientY, 12));
addEventListener('pointerdown', e => hundir(e.clientX, e.clientY, 60));
medir();
requestAnimationFrame(dibujar);