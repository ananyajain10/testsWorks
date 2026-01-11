import request from 'supertest';
import {describe, it, expect, vi} from 'vitest';
import {app} from '../index';

vi.mock('../db', ()=>({
    prismaClient: {sum : {create: vi.fn()}}
}))

describe(' Post /sum', ()=>{
    it("should return the sum of a and b for valid input", async ()=>{
        const ans = await request(app).post('/sum').send({a: 10, b: 5});
        expect(ans.status).toBe(200);
        expect(ans.body.answer).toBe(15);
    })

    it("should return 411 for invalid input", async ()=>{
        const ans = await request(app).post('/sum').send({a: ["slkd"]});
        expect(ans.status).toBe(411);
        expect(ans.body.message).toBe("Invalid input");
    })
}) 