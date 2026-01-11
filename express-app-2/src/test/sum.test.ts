import { describe, expect, it } from "@jest/globals";
import request from "supertest";
import { app } from "../index";

describe("post /sum", () => {
  it("should give sum of a and b", async () => {
    const res = await request(app).post("/sum").send({
      a: 10,
      b: 20,
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.answer).toBe(30);
  });

  it('should return error for invalid input', async () => {
    const res = await request(app).post('/sum').send({
        a: ["sfd"]
    })
    expect(res.statusCode).toBe(411);
    expect(res.body.message).toBe("Invalid input");
  })
});
