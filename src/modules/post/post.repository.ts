import { FileStorage } from "../../infrastructure/storage/file.storage";
import { Post } from "./post.types";

export class PostRepository {
  private storage = new FileStorage();

  async findAll(): Promise<Post[]> {
    return this.storage.read();
  }

  async saveAll(posts: Post[]): Promise<void> {
    await this.storage.write(posts);
  }
}
