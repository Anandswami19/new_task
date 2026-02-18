import { Router } from "express";
import { PostService } from "./post.service";

const router = Router();
const service = new PostService();

router.post("/", async (req, res) => {
  const { userId, content, media } = req.body;
  const post = await service.createPost(userId, content, media);
  res.json(post);
});

router.get("/feed", async (req, res) => {
  const { cursor, limit } = req.query;
  const result = await service.getFeed(
    Number(limit) || 5,
    cursor as string
  );
  res.json(result);
});

router.post("/:id/like", async (req, res) => {
  const count = await service.likePost(req.params.id, req.body.userId);
  res.json({ likes: count });
});

router.post("/:id/comment", async (req, res) => {
  const comments = await service.commentPost(
    req.params.id,
    req.body.userId,
    req.body.text
  );
  res.json(comments);
});

router.post("/:id/share", async (req, res) => {
  const count = await service.sharePost(req.params.id);
  res.json({ shareCount: count });
});

export default router;
