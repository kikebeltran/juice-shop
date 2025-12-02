const { Op } = require('sequelize');
const { Product } = require('../models');
const { validateSearchTerm } = require('../utils/validation');
const logger = require('../utils/logger');

/**
 * GET /search
 * Search products by name.
 * Security Fix: Prevent SQL Injection (CWE-89) by using a parameterized Sequelize query
 * and whitelist validation of the search term.
 */
async function searchProducts(req, res, next) {
  try {
    const rawTerm = req.query.q || '';
    // Validate input against whitelist regex
    const searchTerm = validateSearchTerm(rawTerm);

    const products = await Product.findAll({
      where: {
        name: {
          [Op.iLike]: `%${searchTerm}%`
        }
      }
    });

    res.json({ data: products });
  } catch (err) {
    logger.error('Error in searchProducts:', err);
    next(err);
  }
}

module.exports = {
  searchProducts
};
