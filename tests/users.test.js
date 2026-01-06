// tests/users.test.js
const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../src/app");
const { connectDB } = require("../src/config/db");

let mongo;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  const uri = mongo.getUri();
  await connectDB(uri);
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  await mongo.stop();
});

describe("Users API", () => {
  test("POST /api/users creates a user", async () => {
    const res = await request(app)
      .post("/api/users")
      .send({
        name: "Grace Hopper",
        email: "grace@example.com",
        role: "admin",
      });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("_id");
    expect(res.body.email).toBe("grace@example.com");
  });

  test("POST /api/users validates required fields", async () => {
    const res = await request(app)
      .post("/api/users")
      .send({ name: "No Email" });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("message");
  });

  test("GET /api/users lists users with pagination", async () => {
    await request(app)
      .post("/api/users")
      .send({ name: "Ada Lovelace", email: "ada@example.com" });
    await request(app)
      .post("/api/users")
      .send({ name: "Alan Turing", email: "alan@example.com" });

    const res = await request(app).get("/api/users?limit=2&page=1");

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("items");
    expect(Array.isArray(res.body.items)).toBe(true);
    expect(res.body.items.length).toBeLessThanOrEqual(2);
    expect(res.body).toHaveProperty("total");
  });

  test("PATCH /api/users/:id updates a user", async () => {
    const create = await request(app)
      .post("/api/users")
      .send({ name: "Update Me", email: "update@example.com" });

    const id = create.body._id;

    const res = await request(app)
      .patch(`/api/users/${id}`)
      .send({ role: "guest" });

    expect(res.status).toBe(200);
    expect(res.body.role).toBe("guest");
  });

  test("PATCH /api/users/:id returns 404 for missing user", async () => {
    const fakeId = new mongoose.Types.ObjectId();

    const res = await request(app)
      .patch(`/api/users/${fakeId}`)
      .send({ role: "guest" });

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("message");
  });
});
