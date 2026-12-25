// Imagen de relleno. Luego será una ruta real, por ejemplo '../img/producto1-inicial.webp'
const relleno = (texto, ancho, alto) =>
  'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${alto}"><rect width="100%" height="100%" fill="#6e1f32"/><text x="50%" y="52%" font-size="28" text-anchor="middle" fill="#f2d589">${texto}</text></svg>`
  );

// 12 productos de ejemplo. Después vendrán de MySQL
const productos = Array.from({ length: 12 }, (_, i) => ({
  nombre: `Producto ${i + 1}`,
  descripcion: 'Descripción del producto.',
  inicial: relleno(`producto ${i + 1}`, 400, 300),
  perfiles: Array.from({ length: 6 }, (_, j) => relleno(`perfil ${j + 1}`, 240, 360))
}));

const contenedor = document.getElementById('catalogo');

const lista = () => `
  <h1 class="burbuja">catálogo.</h1>
  <div class="rejilla">
    ${productos.map((p, i) => `
      <a class="tarjeta" href="#producto-${i + 1}">
        <img src="${p.inicial}" alt="${p.nombre}">
      </a>`).join('')}
  </div>`;

const detalle = (p) => `
  <a class="volver" href="#catalogo">← catálogo</a>
  <div class="cabecera">
    <div class="tarjeta texto">
      <h2>${p.nombre}</h2>
      <p>${p.descripcion}</p>
    </div>
    <div class="tarjeta"><img src="${p.inicial}" alt="${p.nombre}, imagen inicial"></div>
  </div>
  <div class="perfiles">
    ${p.perfiles.map((ruta, i) => `
      <div class="tarjeta"><img src="${ruta}" alt="${p.nombre}, perfil ${i + 1}"></div>`).join('')}
  </div>`;

// La dirección (#producto-3) decide qué pantalla se muestra
function mostrar() {
  const producto = productos[Number(location.hash.replace('#producto-', '')) - 1];
  contenedor.innerHTML = producto ? detalle(producto) : lista();
  scrollTo(0, 0);
}

addEventListener('hashchange', mostrar);
mostrar();