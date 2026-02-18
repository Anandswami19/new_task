import { v4 as uuid } from "uuid";
import { PostRepository } from "./post.repository";
import { Post } from "./post.types";
import { MemoryCache } from "../../infrastructure/cache/memory.cache";
import { encodeCursor, decodeCursor } from "../../utils/pagination";

export class PostService {
  private repo = new PostRepository();
  private cache = new MemoryCache();

  async createPost(userId: string, content: string, media?: string[]) {
    const posts = await this.repo.findAll();

    const newPost: Post = {
      id: uuid(),
      userId,
      content,
      media,
      createdAt: Date.now(),
      likes: [],
      comments: [],
      shareCount: 0
    };

    posts.push(newPost);
    await this.repo.saveAll(posts);

    this.cache.clear(); // invalidate feed cache

    return newPost;
  }

  async getFeed(limit = 5, cursor?: string) {
    const cacheKey = `feed:${limit}:${cursor || "start"}`;
    const cached = this.cache.get(cacheKey);
    if (cached) return cached;

    const posts = await this.repo.findAll();

    const sorted = posts.sort((a, b) => {
      if (b.createdAt === a.createdAt)
        return b.id.localeCompare(a.id);
      return b.createdAt - a.createdAt;
    });

    let startIndex = 0;

    if (cursor) {
      const decoded = decodeCursor(cursor);
      startIndex =
        sorted.findIndex(
          p => p.createdAt === decoded.createdAt && p.id === decoded.id
        ) + 1;
    }

    const paginated = sorted.slice(startIndex, startIndex + limit);

    const nextCursor =
      paginated.length === limit
        ? encodeCursor(
            paginated[paginated.length - 1].createdAt,
            paginated[paginated.length - 1].id
          )
        : null;

    const result = { data: paginated, nextCursor };

    this.cache.set(cacheKey, result);

    return result;
  }

  async likePost(postId: string, userId: string) {
    const posts = await this.repo.findAll();
    const post = posts.find(p => p.id === postId);
    if (!post) throw new Error("Post not found");

    if (!post.likes.includes(userId)) {
      post.likes.push(userId);
    }

    await this.repo.saveAll(posts);
    this.cache.clear();

    return post.likes.length;
  }

  async commentPost(postId: string, userId: string, text: string) {
    const posts = await this.repo.findAll();
    const post = posts.find(p => p.id === postId);
    if (!post) throw new Error("Post not found");

    post.comments.push({
      id: uuid(),
      userId,
      text,
      createdAt: Date.now()
    });

    await this.repo.saveAll(posts);
    this.cache.clear();

    return post.comments;
  }

  async sharePost(postId: string) {
    const posts = await this.repo.findAll();
    const post = posts.find(p => p.id === postId);
    if (!post) throw new Error("Post not found");

    post.shareCount += 1;

    await this.repo.saveAll(posts);
    this.cache.clear();

    return post.shareCount;
  }
}
