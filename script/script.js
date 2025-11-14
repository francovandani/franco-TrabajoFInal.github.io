document.addEventListener('DOMContentLoaded', () => {
  // Funciones comunes
  function obtenerCarritoDeStorage() {
    const json = localStorage.getItem('carrito');
    return json ? JSON.parse(json) : [];
  }

  function guardarCarritoEnStorage(carrito) {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }

  function actualizarContadorCarrito() {
    const carrito = obtenerCarritoDeStorage();
    const contador = document.querySelector('#carrito-contador');
    if (!contador) return;
    const total = carrito.reduce((sum, prod) => sum + prod.cantidad, 0);
    if (total > 0) {
      contador.textContent = total;
      contador.classList.remove('d-none');
    } else {
      contador.textContent = '0';
      contador.classList.add('d-none');
    }
  }

  // Código para index.html (agregar productos)
  const botonesAgregar = document.querySelectorAll('.btn-agregar');
  botonesAgregar.forEach(boton => {
    boton.addEventListener('click', e => {
      e.preventDefault();
      const producto = {
        id: boton.dataset.id,
        nombre: boton.dataset.nombre,
        precio: parseFloat(boton.dataset.precio),
        imagen: boton.dataset.imagen,
        cantidad: 1
      };
      let carrito = obtenerCarritoDeStorage();
      const itemExistente = carrito.find(item => item.id === producto.id);
      if (itemExistente) {
        itemExistente.cantidad++;
      } else {
        carrito.push(producto);
      }
      guardarCarritoEnStorage(carrito);
      alert('Producto agregado al carrito!');
      actualizarContadorCarrito();
    });
  });

  actualizarContadorCarrito();

  // Código para carrito.html (mostrar carrito, eliminar, vaciar)
  if (document.body.contains(document.querySelector('#lista-carrito'))) {
    mostrarCarrito();

    function mostrarCarrito() {
      const carrito = obtenerCarritoDeStorage();
      const lista = document.querySelector('#lista-carrito');
      const mensajeVacio = document.querySelector('#carrito-vacio');
      const contenedorTotal = document.querySelector('#carrito-total-contenedor');
      const totalEl = document.querySelector('#total-carrito');

      lista.innerHTML = '';

      if (carrito.length === 0) {
        mensajeVacio.style.display = 'block';
        contenedorTotal.style.display = 'none';
        totalEl.textContent = 'Total: $0';
        return;
      } else {
        mensajeVacio.style.display = 'none';
        contenedorTotal.style.display = 'flex';
      }

      let totalGeneral = 0;
      carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        totalGeneral += subtotal;
        const fila = document.createElement('tr');
        fila.innerHTML = `
          <td><img src="${item.imagen}" alt="${item.nombre}" width="100"></td>
          <td>${item.nombre}</td>
          <td>$${item.precio.toLocaleString('es-ES')}</td>
          <td class="text-center">${item.cantidad}</td>
          <td>$${subtotal.toLocaleString('es-ES')}</td>
          <td><button class="btn btn-danger btn-sm eliminar" data-id="${item.id}">Eliminar</button></td>
        `;
        lista.appendChild(fila);
      });

      totalEl.textContent = `Total: $${totalGeneral.toLocaleString('es-ES')}`;

      // Eliminar productos individual
      document.querySelectorAll('.eliminar').forEach(boton => {
        boton.addEventListener('click', e => {
          const id = e.target.getAttribute('data-id');
          let carrito = obtenerCarritoDeStorage();
          carrito = carrito.filter(prod => prod.id !== id);
          guardarCarritoEnStorage(carrito);
          mostrarCarrito();
          actualizarContadorCarrito();
        });
      });
    }

    // Vaciar carrito
    const btnVaciar = document.querySelector('#btn-vaciar-carrito');
    if (btnVaciar) {
      btnVaciar.addEventListener('click', () => {
        if (confirm('¿Estás seguro de que quieres vaciar todo el carrito?')) {
          localStorage.removeItem('carrito');
          mostrarCarrito();
          actualizarContadorCarrito();
        }
      });
    }
  }
});

document.getElementById('login').addEventListener('submit', function(e) {
    e.preventDefault();
    window.location.href = 'index.html';
});