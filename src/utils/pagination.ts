export function encodeCursor(createdAt: number, id: string): string {
  return Buffer.from(`${createdAt}_${id}`).toString("base64");
}

export function decodeCursor(cursor: string) {
  const decoded = Buffer.from(cursor, "base64").toString("ascii");
  const [createdAt, id] = decoded.split("_");
  return { createdAt: Number(createdAt), id };
}
