<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>EvaluacionMERN · Calificaciones</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="css/style.css" rel="stylesheet">
</head>
<body>

  <nav class="navbar navbar-expand-lg navbar-dark navbar-evaluacion">
    <div class="container">
      <span class="navbar-brand">📋 EvaluacionMERN</span>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="nav">
        <ul class="navbar-nav me-auto">
          <li class="nav-item"><a class="nav-link" href="proveedores.html">Proveedores</a></li>
          <li class="nav-item"><a class="nav-link" href="productos.html">Productos</a></li>
          <li class="nav-item"><a class="nav-link active" href="calificaciones.html">Calificaciones</a></li>
          <li class="nav-item"><a class="nav-link" href="comentarios.html">Comentarios</a></li>
          <li class="nav-item"><a class="nav-link" href="usuarios.html">Usuarios</a></li>
        </ul>
        <div id="usuarioNavbar" class="d-flex align-items-center"></div>
      </div>
    </div>
  </nav>

  <div class="container py-4">
    <div id="alerta"></div>

    <div class="card card-panel">
      <div class="card-header d-flex justify-content-between align-items-center">
        <span>Calificaciones de proveedores</span>
        <button class="btn btn-sm btn-acento" data-bs-toggle="modal" data-bs-target="#modalCalificacion" onclick="abrirNuevo()">+ Nueva calificación</button>
      </div>
      <div class="card-body">
        <div class="table-responsive">
          <table class="table table-hover align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Proveedor</th>
                <th>Usuario</th>
                <th>Estrellas</th>
                <th>Fecha</th>
                <th class="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody id="tablaCalificaciones">
              <tr><td colspan="6" class="text-center text-muted py-4">Cargando...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal crear/editar -->
  <div class="modal fade" id="modalCalificacion" tabindex="-1">
    <div class="modal-dialog">
      <div class="modal-content">
        <form id="formCalificacion">
          <div class="modal-header">
            <h5 class="modal-title" id="tituloModal">Nueva calificación</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <input type="hidden" id="idCalificacion">
            <div class="mb-3">
              <label class="form-label">Proveedor</label>
              <select class="form-select" id="idProveedor" required></select>
            </div>
            <div class="mb-3">
              <label class="form-label">Usuario</label>
              <select class="form-select" id="idUsuario" required></select>
            </div>
            <div class="mb-3">
              <label class="form-label">Estrellas (1 a 5)</label>
              <select class="form-select" id="estrellas" required>
                <option value="1">⭐ 1</option>
                <option value="2">⭐⭐ 2</option>
                <option value="3">⭐⭐⭐ 3</option>
                <option value="4">⭐⭐⭐⭐ 4</option>
                <option value="5" selected>⭐⭐⭐⭐⭐ 5</option>
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Cancelar</button>
            <button type="submit" class="btn btn-acento">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="js/api.js"></script>
  <script src="js/auth.js"></script>
  <script src="js/calificaciones.js"></script>
</body>
</html>
