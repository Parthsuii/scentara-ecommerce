const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.post('/', orderController.placeOrder);
router.get('/', orderController.getOrderHistory);
router.get('/:id', orderController.getOrderDetail);

module.exports = router;
