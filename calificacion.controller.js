const pool = require('../config/db');

// GET /api/usuarios
exports.getAll = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT idUsuario, nombre, correo, fechaRegistro FROM Usuario ORDER BY idUsuario DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener usuarios', error: err.message });
  }
};

// GET /api/usuarios/:id
exports.getById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT idUsuario, nombre, correo, fechaRegistro FROM Usuario WHERE idUsuario = ?',
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener el usuario', error: err.message });
  }
};

// POST /api/usuarios
exports.create = async (req, res) => {
  try {
    const { nombre, correo, password } = req.body;
    if (!nombre || !correo || !password) {
      return res.status(400).json({ mensaje: 'nombre, correo y password son obligatorios' });
    }
    const [result] = await pool.query(
      'INSERT INTO Usuario (nombre, correo, password) VALUES (?, ?, ?)',
      [nombre, correo, password]
    );
    res.status(201).json({ idUsuario: result.insertId, nombre, correo });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ mensaje: 'Ese correo ya está registrado' });
    }
    res.status(500).json({ mensaje: 'Error al crear el usuario', error: err.message });
  }
};

// PUT /api/usuarios/:id
exports.update = async (req, res) => {
  try {
    const { nombre, correo, password } = req.body;
    const [existe] = await pool.query('SELECT idUsuario FROM Usuario WHERE idUsuario = ?', [req.params.id]);
    if (existe.length === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });

    if (password) {
      await pool.query(
        'UPDATE Usuario SET nombre = ?, correo = ?, password = ? WHERE idUsuario = ?',
        [nombre, correo, password, req.params.id]
      );
    } else {
      await pool.query(
        'UPDATE Usuario SET nombre = ?, correo = ? WHERE idUsuario = ?',
        [nombre, correo, req.params.id]
      );
    }
    res.json({ mensaje: 'Usuario actualizado correctamente' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ mensaje: 'Ese correo ya está registrado' });
    }
    res.status(500).json({ mensaje: 'Error al actualizar el usuario', error: err.message });
  }
};

// DELETE /api/usuarios/:id
exports.remove = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM Usuario WHERE idUsuario = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    res.json({ mensaje: 'Usuario eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al eliminar el usuario', error: err.message });
  }
};

// POST /api/usuarios/login  -> login SIMULADO (sin tokens ni sesiones, solo demo)
exports.login = async (req, res) => {
  try {
    const { correo, password } = req.body;
    if (!correo || !password) {
      return res.status(400).json({ mensaje: 'correo y password son obligatorios' });
    }
    const [rows] = await pool.query(
      'SELECT idUsuario, nombre, correo FROM Usuario WHERE correo = ? AND password = ?',
      [correo, password]
    );
    if (rows.length === 0) {
      return res.status(401).json({ mensaje: 'Correo o contraseña incorrectos' });
    }
    // Demo: no se genera token real, solo se retorna el usuario
    res.json({ mensaje: 'Login exitoso (simulado)', usuario: rows[0] });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al iniciar sesión', error: err.message });
  }
};
