const pool = require('../config/db');

exports.getAll = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, pr.nombre AS nombreProveedor, pr.empresa AS empresaProveedor
       FROM Producto p
       JOIN Proveedor pr ON pr.idProveedor = p.idProveedor
       ORDER BY p.idProducto DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener productos', error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, pr.nombre AS nombreProveedor
       FROM Producto p JOIN Proveedor pr ON pr.idProveedor = p.idProveedor
       WHERE p.idProducto = ?`,
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ mensaje: 'Producto no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener el producto', error: err.message });
  }
};

// GET /api/productos/proveedor/:idProveedor
exports.getByProveedor = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Producto WHERE idProveedor = ? ORDER BY idProducto DESC', [req.params.idProveedor]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al obtener productos del proveedor', error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { idProveedor, nombre, categoria, precio, estado } = req.body;
    if (!idProveedor || !nombre) {
      return res.status(400).json({ mensaje: 'idProveedor y nombre son obligatorios' });
    }
    const [result] = await pool.query(
      'INSERT INTO Producto (idProveedor, nombre, categoria, precio, estado) VALUES (?, ?, ?, ?, ?)',
      [idProveedor, nombre, categoria || null, precio || null, estado || 'Disponible']
    );
    res.status(201).json({ idProducto: result.insertId, idProveedor, nombre, categoria, precio, estado });
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ mensaje: 'El proveedor indicado no existe' });
    }
    res.status(500).json({ mensaje: 'Error al crear el producto', error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { idProveedor, nombre, categoria, precio, estado } = req.body;
    const [result] = await pool.query(
      'UPDATE Producto SET idProveedor = ?, nombre = ?, categoria = ?, precio = ?, estado = ? WHERE idProducto = ?',
      [idProveedor, nombre, categoria || null, precio || null, estado || 'Disponible', req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Producto no encontrado' });
    res.json({ mensaje: 'Producto actualizado correctamente' });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al actualizar el producto', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM Producto WHERE idProducto = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ mensaje: 'Producto no encontrado' });
    res.json({ mensaje: 'Producto eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ mensaje: 'Error al eliminar el producto', error: err.message });
  }
};
