// Foto de relleno. Cámbiala por rutas reales, por ejemplo '../img/cuaderno-frente.webp'
const relleno = (texto) =>
  'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="#6e1f32"/><text x="2" y="1.65" font-size=".4" text-anchor="middle" fill="#f2d589">${texto}</text></svg>`
  );

// Producto de ejemplo. Después vendrá de MySQL
const productos = [
  {
    nombre: 'Cuaderno universitario',
    precio: 18.5,
    fotos: ['Frente', 'Lado', 'Atrás', 'Detalle'].map(relleno),
    specs: { Marca: 'Ejemplo', Hojas: '100', Medidas: '21 × 27 cm', Existencias: '25' }
  }
];

const $ = (id) => document.getElementById(id);

function abrir(producto) {
  const foto = $('foto');
  foto.src = producto.fotos[0];
  foto.alt = producto.nombre;
  $('nombre').textContent = producto.nombre;
  $('specs').replaceChildren(...Object.entries(producto.specs).map(([clave, valor]) => {
    const li = document.createElement('li');
    li.textContent = `${clave}: ${valor}`;
    return li;
  }));
  $('miniaturas').replaceChildren(...producto.fotos.map((ruta, i) => {
    const boton = document.createElement('button');
    boton.className = 'mini';
    boton.innerHTML = `<img src="${ruta}" alt="Vista ${i + 1}">`;
    boton.onclick = () => (foto.src = ruta);
    return boton;
  }));
  $('detalle').showModal();
}

productos.forEach((producto) => {
  const tarjeta = document.createElement('article');
  tarjeta.innerHTML = `
    <img src="${producto.fotos[0]}" alt="${producto.nombre}">
    <h2>${producto.nombre}</h2>
    <p>Q${producto.precio.toFixed(2)}</p>
    <button>Ver detalles</button>`;
  tarjeta.querySelector('button').onclick = () => abrir(producto);
  $('catalogo').append(tarjeta);
});

$('cerrar').onclick = () => $('detalle').close();