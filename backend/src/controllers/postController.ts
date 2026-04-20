import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createPost = async (req: any, res: Response) => {
  const { title, content } = req.body;

  const post = await prisma.post.create({
    data: {
      title,
      content,
      authorId: req.user.id,
    },
  });

  res.json(post);
};

export const getPosts = async (_req: Request, res: Response) => {
  const posts = await prisma.post.findMany({
    include: {
      author: true, // ✅ works now
    },
    orderBy: {
      createdAt: "desc", // ✅ works now
    },
  });

  res.json(posts);
};