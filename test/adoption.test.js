import * as chai from "chai";
import supertest from "supertest";
import app from "../src/app.js";

const expect = chai.expect;
const requester = supertest(app);

describe("Tests Adoption Router", () => {

  it("GET /api/adoptions debe devolver 200", async () => {
    const response = await requester.get("/api/adoptions");
    expect(response.status).to.equal(200);
  });

  it("POST /api/adoptions debe crear adopción", async () => {
    const mockData = {
      user: "someUserId",
      pet: "somePetId"
    };

    const response = await requester.post("/api/adoptions").send(mockData);
    expect(response.status).to.be.oneOf([200,201]);
  });

  it("POST /api/adoptions debe fallar si faltan datos", async () => {
    const response = await requester.post("/api/adoptions").send({});
    expect(response.status).to.equal(400);
  });

});
