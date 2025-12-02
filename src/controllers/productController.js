// src/controllers/productController.js
const { sequelize, Sequelize } = require('../models')

/**
 * Controller: Search products by name.
 *
 * Security Fix: Prevent SQL Injection (CWE-89)
 * The previous implementation concatenated the raw user input into the SQL string,
 * allowing an attacker to inject arbitrary SQL. This version uses a parameterised
 * query with Sequelize replacements, ensuring the input is treated as data.
 */
exports.searchProducts = async (req, res) => {
  // At this point, req.query.q has already been validated by middleware.
  const searchTerm = req.query.q || ''
  const sql = 'SELECT * FROM Products WHERE name LIKE :search'
  const replacements = { search: `%${searchTerm}%` }
  try {
    const products = await sequelize.query(sql, {
      replacements,
      type: Sequelize.QueryTypes.SELECT
    })
    res.json(products)
  } catch (error) {
    console.error('Database error in searchProducts:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
