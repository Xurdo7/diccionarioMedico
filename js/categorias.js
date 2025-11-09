const params = new URLSearchParams(window.location.search);
const menuId = params.get('menu');

let todosLosProductos = [];

fetch('data/menus.json')
  .then(res => res.json())
  .then(data => {
    const menu = data.menus.find(m => m.id == menuId);
    if (!menu) {
      document.getElementById('titulo-menu').textContent = 'Menú no encontrado';
      return;
    }

    document.getElementById('titulo-menu').textContent = menu.nombre;

    const menuSecundario = document.getElementById('menu-secundario');
    menu.submenus.forEach(sub => {
      const link = document.createElement('a');
      link.href = `producto.html?codigo=${sub.codigo}&nombre=${encodeURIComponent(sub.nombre)}`;
      link.textContent = sub.nombre;
      menuSecundario.appendChild(link);

      // recopilar productos para el buscador
        console.warn("se hace push del producto:"+sub.nombre);
        
        todosLosProductos.push({
          nombre: sub.nombre,
          codigo: sub.codigo,
          menuId:menu.id
        });
       

    });

    inicializarBuscador();
  });

function inicializarBuscador() {
  const input = document.getElementById('buscador');
  const resultados = document.getElementById('resultados-busqueda');

  input.addEventListener('input', () => {
    const texto = input.value.toLowerCase();
    resultados.innerHTML = '';

    if (texto.length < 2) return;

    const filtrados = todosLosProductos.filter(p =>
      p.nombre.toLowerCase().includes(texto)
    );

    if (filtrados.length === 0) {
      resultados.innerHTML = '<p>Sin resultados</p>';
      return;
    }

    const ul = document.createElement('ul');
    filtrados.forEach(p => {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = `producto.html?codigo=${p.codigo}&nombre=${encodeURIComponent(p.nombre)}`;
      link.textContent = p.nombre;
      li.appendChild(link);
      ul.appendChild(li);
    });
    resultados.appendChild(ul);
  });
}