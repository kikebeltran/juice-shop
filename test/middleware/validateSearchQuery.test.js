// test/middleware/validateSearchQuery.test.js
const request = require('supertest')
const express = require('express')
const validateSearchQuery = require('../../src/middleware/validateSearchQuery')

const app = express()
app.get('/test', validateSearchQuery, (req, res) => res.status(200).json({ ok: true }))

describe('validateSearchQuery middleware', () => {
  test('allows valid query', async () => {
    const response = await request(app).get('/test?q=valid-search_123')
    expect(response.status).toBe(200)
    expect(response.body).toEqual({ ok: true })
  })

  test('rejects overly long query', async () => {
    const long = 'a'.repeat(101)
    const response = await request(app).get(`/test?q=${long}`)
    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('error')
  })

  test('rejects invalid characters', async () => {
    const response = await request(app).get('/test?q=invalid%3BDROP%20TABLE')
    expect(response.status).toBe(400)
    expect(response.body).toHaveProperty('error')
  })

  test('passes when q is missing', async () => {
    const response = await request(app).get('/test')
    expect(response.status).toBe(200)
    expect(response.body).toEqual({ ok: true })
  })
})
