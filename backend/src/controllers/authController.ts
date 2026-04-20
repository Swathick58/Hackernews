import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

// ✅ REGISTER (MUST EXIST)
export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashed,
    },
  });

  res.json(user);
};

// ✅ LOGIN (your fixed version)
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      password: true,
    },
  });

  if (!user) return res.status(401).json("User not found");

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) return res.status(401).json("Invalid password");
  const token =  jwt.sign({ id: user.id }, process.env.JWT_SECRET!);

  res.json({ token });
};