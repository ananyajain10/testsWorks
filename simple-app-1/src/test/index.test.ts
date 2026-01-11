import {describe, expect, it} from '@jest/globals';
import {sum, mul} from '../index';

describe("check the sum", ()=>{
    const ans = sum(1,2);
    it('should give 1 and 2 sum as 3', ()=>{
        expect(ans).toBe(3);
    })

    it('should give negative additions negative', ()=>{
        const ans = sum(-1,-1);
        expect(ans).toBe(-2);
    })
})

describe('should multiply correct', ()=>{
    it("should give 2 multiplied by 3 as 6", ()=>{
        const ans = mul(2,3);
        expect(ans).toBe(6);
    })
})