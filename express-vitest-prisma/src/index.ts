import express from "express";
import { z } from "zod";
import {prismaClient} from './db';

export const app = express();
app.use(express.json());

export const userS = z.object({
  a: z.number(),
  b: z.number(),
});

app.post("/sum", (req, res) => {
  const parsedData = userS.safeParse(req.body);
  if (!parsedData.success) {
    return res.status(411).json({ message: "Invalid input" });
  }

  const ans = parsedData.data.a + parsedData.data.b;
  prismaClient.sum.create({
    a: parsedData.data.a,
    b: parsedData.data.b,
    answer: ans
  })
  res.json({ answer: ans });
});
