const express = require('express')
const { createRestaurant, getRestaurant, updateRestaurant, listRestaurants } = require('../data/memoryStore')

const router = express.Router()

router.post('/v1/restaurants', (req, res) => {
  const created = createRestaurant(req.body || {})
  res.status(201).json(created)
})

router.get('/v1/restaurants/:id', (req, res) => {
  const item = getRestaurant(req.params.id)
  if (!item) return res.status(404).json({ error: 'Not found' })
  res.json(item)
})

router.put('/v1/restaurants/:id', (req, res) => {
  const updated = updateRestaurant(req.params.id, req.body || {})
  if (!updated) return res.status(404).json({ error: 'Not found' })
  res.json(updated)
})

router.get('/v1/restaurants', (req, res) => {
  res.json(listRestaurants())
})

module.exports = router