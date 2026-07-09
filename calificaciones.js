:root {
  --azul-oscuro: #10233b;
  --azul: #163d63;
  --acento: #2aa9a0;
  --acento-oscuro: #1d8880;
  --gris-fondo: #f5f7f9;
  --texto-suave: #5a6b7a;
}

body {
  background-color: var(--gris-fondo);
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  color: #1c2b39;
}

.navbar-evaluacion {
  background-color: var(--azul-oscuro) !important;
}

.navbar-evaluacion .navbar-brand {
  font-weight: 700;
  letter-spacing: 0.3px;
}

.navbar-evaluacion .nav-link {
  color: rgba(255, 255, 255, 0.75) !important;
  font-weight: 500;
}

.navbar-evaluacion .nav-link.active,
.navbar-evaluacion .nav-link:hover {
  color: #ffffff !important;
}

.btn-acento {
  background-color: var(--acento);
  border-color: var(--acento);
  color: #fff;
}

.btn-acento:hover {
  background-color: var(--acento-oscuro);
  border-color: var(--acento-oscuro);
  color: #fff;
}

.card-panel {
  border: none;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(16, 35, 59, 0.08);
}

.card-panel .card-header {
  background-color: #fff;
  border-bottom: 1px solid #eef1f4;
  border-radius: 12px 12px 0 0 !important;
  font-weight: 600;
  color: var(--azul-oscuro);
}

table.table thead {
  background-color: var(--azul-oscuro);
  color: #fff;
}

table.table thead th {
  border: none;
  font-weight: 500;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.estrellas {
  color: #f0ad4e;
  letter-spacing: 2px;
}

.badge-disponible {
  background-color: var(--acento);
}

.badge-agotado {
  background-color: #b23b3b;
}

.login-card {
  max-width: 420px;
  margin: 6rem auto;
}

.usuario-actual-chip {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border-radius: 30px;
  padding: 4px 14px;
  font-size: 0.85rem;
}

.form-label {
  font-weight: 500;
  color: var(--azul-oscuro);
}
