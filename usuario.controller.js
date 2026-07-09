const pool = require('../config/db');

exports.getAll = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Proveedor ORDER BY idProveedor DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener proveedores', error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Proveedor WHERE idProveedor = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ mensaje: 'Proveedor no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener el proveedor', error: err.message });
  }
};

// GET /api/proveedores/:id/resumen -> promedio de estrellas y total de comentarios
exports.getResumen = async (req, res) => {
  try {
    const { id } = req.params;
    const [[calif]] = await pool.query(
      'SELECT COUNT(*) AS totalCalificaciones, ROUND(AVG(estrellas),2) AS promedioEstrellas FROM Calificacion WHERE idProveedor = ?',
      [id]
    );
    const [[coment]] = await pool.query(
      'SELECT COUNT(*) AS totalComentarios FROM Comentario WHERE idProveedor = ?',
      [id]
    );
    res.json({ ...calif, ...coment });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener el resumen', error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { nombre, empresa, telefono, correo, direccion } = req.body;
    if (!nombre || !empresa) {
      return res.status(400).json({ mensaje: 'nombre y empresa son obligatorios' });
    }
    const [result] = await pool.query(
      'INSERT INTO Proveedor (nombre, empresa, telefono, correo, direccion) VALUES (?, ?, ?, ?, ?)',
      [nombre, empresa, telefono || null, correo || null, direccion || null]
    );
    res.status(201).json({ idProveedor: result.insertId, nombre, empresa, telefono, correo, direccion });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al crear el proveedor', error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { nombre, empresa, telefono, correo, direccion } = req.body;
    const [result] = await pool.query(
      'UPDATE Proveedor SET nombre = ?, empresa = ?, telefono = ?, correo = ?, direccion = ? WHERE idProveedor = ?',
      [nombre, empresa, telefono || null, correo || null, direccion || null, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Proveedor no encontrado' });
    res.json({ mensaje: 'Proveedor actualizado correctamente' });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al actualizar el proveedor', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM Proveedor WHERE idProveedor = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Proveedor no encontrado' });
    res.json({ mensaje: 'Proveedor eliminado correctamente (junto con sus productos, calificaciones y comentarios)' });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al eliminar el proveedor', error: err.message });
  }
};
