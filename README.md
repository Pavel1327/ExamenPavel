protegerPagina();
pintarUsuarioEnNavbar();

const modalUsuario = new bootstrap.Modal(document.getElementById('modalUsuario'));

async function cargarUsuarios() {
  const tbody = document.getElementById('tablaUsuarios');
  try {
    const usuarios = await api.get('/usuarios');
    if (usuarios.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted py-4">Aún no hay usuarios registrados.</td></tr>`;
      return;
    }
    tbody.innerHTML = usuarios.map(u => `
      <tr>
        <td>${u.idUsuario}</td>
        <td>${u.nombre}</td>
        <td>${u.correo}</td>
        <td>${new Date(u.fechaRegistro).toLocaleString()}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-primary" onclick="editar(${u.idUsuario})">Editar</button>
          <button class="btn btn-sm btn-outline-danger" onclick="eliminar(${u.idUsuario})">Eliminar</button>
        </td>
      </tr>
    `).join('');
  } catch (err) {
    mostrarAlerta('alerta', err.message);
    tbody.innerHTML = `<tr><td colspan="5" class="text-center text-danger py-4">No se pudieron cargar los usuarios.</td></tr>`;
  }
}

function abrirNuevo() {
  document.getElementById('formUsuario').reset();
  document.getElementById('idUsuario').value = '';
  document.getElementById('password').required = true;
  document.getElementById('tituloModal').textContent = 'Nuevo usuario';
}

async function editar(id) {
  try {
    const u = await api.get(`/usuarios/${id}`);
    document.getElementById('idUsuario').value = u.idUsuario;
    document.getElementById('nombre').value = u.nombre;
    document.getElementById('correo').value = u.correo;
    document.getElementById('password').value = '';
    document.getElementById('password').required = false;
    document.getElementById('tituloModal').textContent = 'Editar usuario';
    modalUsuario.show();
  } catch (err) {
    mostrarAlerta('alerta', err.message);
  }
}

async function eliminar(id) {
  if (!confirm('¿Eliminar este usuario? También se eliminarán sus calificaciones y comentarios.')) return;
  try {
    await api.delete(`/usuarios/${id}`);
    cargarUsuarios();
  } catch (err) {
    mostrarAlerta('alerta', err.message);
  }
}

document.getElementById('formUsuario').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('idUsuario').value;
  const nombre = document.getElementById('nombre').value.trim();
  const correo = document.getElementById('correo').value.trim();
  const password = document.getElementById('password').value;
  try {
    if (id) {
      await api.put(`/usuarios/${id}`, { nombre, correo, password: password || undefined });
    } else {
      await api.post('/usuarios', { nombre, correo, password });
    }
    modalUsuario.hide();
    cargarUsuarios();
  } catch (err) {
    mostrarAlerta('alerta', err.message);
  }
});

cargarUsuarios();
