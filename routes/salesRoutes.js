const express = require('express');
const router = express.Router();
const salesController = require('../controllers/salesController');
const { authenticateJWT, requireRole } = require('../middleware/auth');

/**
 * @swagger
 * tags:
 *   name: Sales
 *   description: Cash and credit sales
 */

/**
 * @swagger
 * /sales/cash:
 *   post:
 *     tags: [Sales]
 *     summary: Record a cash sale (Sales Agents)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               produceName:
 *                 type: string
 *               tonnage:
 *                 type: number
 *               amountPaid:
 *                 type: number
 *               buyerName:
 *                 type: string
 *               salesAgentName:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               time:
 *                 type: string
 *     responses:
 *       201:
 *         description: Cash sale recorded
 */
router.post('/cash', authenticateJWT, requireRole('Sales Agent'), salesController.createCashSale);

/**
 * @swagger
 * /sales/credit:
 *   post:
 *     tags: [Sales]
 *     summary: Record a credit/deferred sale (Sales Agents)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               buyerName:
 *                 type: string
 *               nationalID:
 *                 type: string
 *               location:
 *                 type: string
 *               contacts:
 *                 type: string
 *               amountDue:
 *                 type: number
 *               salesAgentName:
 *                 type: string
 *               dueDate:
 *                 type: string
 *                 format: date
 *               produceName:
 *                 type: string
 *               produceType:
 *                 type: string
 *               tonnage:
 *                 type: number
 *               dispatchDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Credit sale recorded
 */
router.post('/credit', authenticateJWT, requireRole('Sales Agent'), salesController.createCreditSale);

module.exports = router;