import { Router } from "express";
import { createPost, getPosts } from "../controllers/postController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.get("/", getPosts);
router.post("/", authMiddleware, createPost);


export default router;