// src/middleware/validateSearchQuery.js
/**
 * Middleware to validate the 'q' query parameter for product search.
 *
 * Security Fix: Input Validation (CWE-20)
 * Ensures the search term contains only alphanumeric characters, spaces,
 * hyphens, and underscores, and limits its length to 100 characters.
 * This prevents malicious payloads from reaching the database layer.
 */
module.exports = (req, res, next) => {
  const { q } = req.query
  // Allow empty search (treated as no filter) but validate when present.
  if (q === undefined) {
    return next()
  }
  const MAX_LENGTH = 100
  const VALID_REGEX = /^[a-zA-Z0-9 _-]*$/
  if (typeof q !== 'string' || q.length > MAX_LENGTH || !VALID_REGEX.test(q)) {
    return res.status(400).json({ error: 'Invalid search query parameter' })
  }
  next()
}
