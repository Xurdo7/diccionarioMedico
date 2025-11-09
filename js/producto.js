const params = new URLSearchParams(window.location.search);
const codigo = params.get('codigo');
const nombre = params.get('nombre');

const titulo = document.getElementById('titulo-producto');
titulo.textContent = nombre || 'Producto';

const img = document.getElementById('imagen-producto');
img.src = `imagenes/${codigo}.png`;

img.onerror = () => {
  img.src = 'imagenes/no-image.png';
  img.alt = 'Imagen no disponible';
};