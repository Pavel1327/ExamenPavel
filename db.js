const pool = require('../config/db');

exports.getAll = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT c.*, u.nombre AS nombreUsuario, p.nombre AS nombreProveedor, p.empresa AS empresaProveedor
       FROM Comentario c
       JOIN Usuario u ON u.idUsuario = c.idUsuario
       JOIN Proveedor p ON p.idProveedor = c.idProveedor
       ORDER BY c.idComentario DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener comentarios', error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Comentario WHERE idComentario = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ mensaje: 'Comentario no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener el comentario', error: err.message });
  }
};

// GET /api/comentarios/proveedor/:idProveedor
exports.getByProveedor = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT c.*, u.nombre AS nombreUsuario
       FROM Comentario c JOIN Usuario u ON u.idUsuario = c.idUsuario
       WHERE c.idProveedor = ? ORDER BY c.idComentario DESC`,
      [req.params.idProveedor]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener comentarios del proveedor', error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { idProveedor, idUsuario, comentario } = req.body;
    if (!idProveedor || !idUsuario || !comentario) {
      return res.status(400).json({ mensaje: 'idProveedor, idUsuario y comentario son obligatorios' });
    }
    const [result] = await pool.query(
      'INSERT INTO Comentario (idProveedor, idUsuario, comentario) VALUES (?, ?, ?)',
      [idProveedor, idUsuario, comentario]
    );
    res.status(201).json({ idComentario: result.insertId, idProveedor, idUsuario, comentario });
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ mensaje: 'El proveedor o usuario indicado no existe' });
    }
    res.status(500).json({ mensaje: 'Error al crear el comentario', error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { comentario } = req.body;
    if (!comentario) return res.status(400).json({ mensaje: 'comentario es obligatorio' });
    const [result] = await pool.query(
      'UPDATE Comentario SET comentario = ? WHERE idComentario = ?',
      [comentario, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Comentario no encontrado' });
    res.json({ mensaje: 'Comentario actualizado correctamente' });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al actualizar el comentario', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM Comentario WHERE idComentario = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Comentario no encontrado' });
    res.json({ mensaje: 'Comentario eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al eliminar el comentario', error: err.message });
  }
};
