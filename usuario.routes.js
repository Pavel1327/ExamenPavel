const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/comentario.controller');

router.get('/', ctrl.getAll);
router.get('/proveedor/:idProveedor', ctrl.getByProveedor);
router.get('/:id', ctrl.getById);
router.post('/', ctrl.create);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
