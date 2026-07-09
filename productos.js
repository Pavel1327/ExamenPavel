<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>EvaluacionMERN · Acceso</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="css/style.css" rel="stylesheet">
</head>
<body>

  <nav class="navbar navbar-dark navbar-evaluacion">
    <div class="container">
      <span class="navbar-brand">📋 EvaluacionMERN</span>
    </div>
  </nav>

  <div class="container">
    <div class="card card-panel login-card">
      <div class="card-header">
        Acceso al sistema <span class="badge bg-secondary">demo / sin autenticación real</span>
      </div>
      <div class="card-body p-4">

        <div id="alertaLogin"></div>

        <ul class="nav nav-tabs mb-3" role="tablist">
          <li class="nav-item">
            <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#tabLogin" type="button">Iniciar sesión</button>
          </li>
          <li class="nav-item">
            <button class="nav-link" data-bs-toggle="tab" data-bs-target="#tabRegistro" type="button">Registrarme</button>
          </li>
        </ul>

        <div class="tab-content">
          <!-- LOGIN -->
          <div class="tab-pane fade show active" id="tabLogin">
            <form id="formLogin">
              <div class="mb-3">
                <label class="form-label">Correo</label>
                <input type="email" class="form-control" id="loginCorreo" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Contraseña</label>
                <input type="password" class="form-control" id="loginPassword" required>
              </div>
              <button type="submit" class="btn btn-acento w-100">Ingresar</button>
            </form>
          </div>

          <!-- REGISTRO -->
          <div class="tab-pane fade" id="tabRegistro">
            <form id="formRegistro">
              <div class="mb-3">
                <label class="form-label">Nombre</label>
                <input type="text" class="form-control" id="regNombre" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Correo</label>
                <input type="email" class="form-control" id="regCorreo" required>
              </div>
              <div class="mb-3">
                <label class="form-label">Contraseña</label>
                <input type="password" class="form-control" id="regPassword" required>
              </div>
              <button type="submit" class="btn btn-outline-secondary w-100">Crear cuenta</button>
            </form>
          </div>
        </div>

      </div>
    </div>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="js/api.js"></script>
  <script src="js/auth.js"></script>
  <script>
    // Si ya hay un usuario "logueado", lo mandamos directo al panel
    if (getUsuarioActual()) {
      window.location.href = 'proveedores.html';
    }

    document.getElementById('formLogin').addEventListener('submit', async (e) => {
      e.preventDefault();
      const correo = document.getElementById('loginCorreo').value.trim();
      const password = document.getElementById('loginPassword').value;
      try {
        const data = await api.post('/usuarios/login', { correo, password });
        setUsuarioActual(data.usuario);
        window.location.href = 'proveedores.html';
      } catch (err) {
        mostrarAlerta('alertaLogin', err.message);
      }
    });

    document.getElementById('formRegistro').addEventListener('submit', async (e) => {
      e.preventDefault();
      const nombre = document.getElementById('regNombre').value.trim();
      const correo = document.getElementById('regCorreo').value.trim();
      const password = document.getElementById('regPassword').value;
      try {
        const usuario = await api.post('/usuarios', { nombre, correo, password });
        setUsuarioActual(usuario);
        window.location.href = 'proveedores.html';
      } catch (err) {
        mostrarAlerta('alertaLogin', err.message);
      }
    });
  </script>
</body>
</html>
