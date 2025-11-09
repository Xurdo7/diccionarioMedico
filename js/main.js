let todosLosProductos = [];

fetch('data/menus.json')
  .then(res => res.json())
  .then(data => {
    const menuContainer = document.getElementById('menu-principal');
    data.menus.forEach(menu => {
      const link = document.createElement('a');
      link.href = `categorias.html?menu=${menu.id}`;
      link.textContent = menu.nombre;
      menuContainer.appendChild(link);

      // recopila todos los productos para el buscador
       menu.submenus.forEach(prod => {
          todosLosProductos.push({
            nombre: prod.nombre,
            codigo: prod.codigo,
            menuId: menu.id
          });
        });

      
    });

    inicializarBuscador();
  })
  .catch(err => console.error('Error cargando menú:', err));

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