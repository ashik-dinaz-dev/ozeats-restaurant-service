const request = require("supertest")
const app = require("../src/app")

test("creates a restaurant successfully", async () => {
  const res = await request(app)
    .post("/v1/restaurants")
    .send({ name: "Test Cafe", cuisine: "Italian", location: "Downtown" })
  expect(res.status).toBe(201)
  expect(res.body).toHaveProperty("id")
  expect(res.body.name).toBe("Test Cafe")
})

test("returns 404 for non-existing restaurant", async () => {
  const res = await request(app).get("/v1/restaurants/9999")
  expect(res.status).toBe(404)
  expect(res.body.error).toBe("Not found")
})
