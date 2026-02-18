export interface Comment {
  id: string;
  userId: string;
  text: string;
  createdAt: number;
}

export interface Post {
  id: string;
  userId: string;
  content: string;
  media?: string[];
  createdAt: number;
  likes: string[];
  comments: Comment[];
  shareCount: number;
}
