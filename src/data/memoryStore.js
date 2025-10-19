const restaurants = new Map()
let idCounter = 1

function createRestaurant(data) {
  const id = idCounter++
  const newRestaurant = { id, status: 'open', ...data }
  restaurants.set(id.toString(), newRestaurant)
  return newRestaurant
}

function getRestaurant(id) {
  return restaurants.get(id)
}

function updateRestaurant(id, updates) {
  const existing = restaurants.get(id)
  if (!existing) return null
  const updated = { ...existing, ...updates }
  restaurants.set(id, updated)
  return updated
}

function listRestaurants() {
  return Array.from(restaurants.values())
}

module.exports = { createRestaurant, getRestaurant, updateRestaurant, listRestaurants }