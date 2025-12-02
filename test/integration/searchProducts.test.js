// test/integration/searchProducts.test.js
const request = require('supertest')
const app = require('../../src/app') // Assuming app exports an Express instance

/**
 * Integration tests for /searchProducts endpoint.
 * Verifies that normal searches work and that SQL injection attempts are rejected.
 */
describe('GET /searchProducts', () => {
  test('returns products for a valid search term', async () => {
    const response = await request(app).get('/searchProducts?q=phone')
    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
  })

  test('does not execute injected SQL', async () => {
    const malicious = encodeURIComponent("'; DROP TABLE Users;--")
    const response = await request(app).get(`/searchProducts?q=${malicious}`)
    // Middleware should reject the payload before it reaches the DB
    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('error')
  })
})
