import fs from "fs/promises";
import path from "path";

const FILE_PATH = path.join(__dirname, "../../../data/posts.json");

export class FileStorage {
  async read(): Promise<any[]> {
    try {
      const data = await fs.readFile(FILE_PATH, "utf-8");
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async write(data: any[]): Promise<void> {
    await fs.writeFile(FILE_PATH, JSON.stringify(data, null, 2));
  }
}
