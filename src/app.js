const express = require('express')
const restaurantsRouter = require('./routes/restaurants')

const app = express()
app.use(express.json())
app.use(restaurantsRouter)

app.get('/', (req, res) => {
  res.json({ service: 'restaurant', status: 'ok' })
})

module.exports = app