export interface User {
  id: string;
  username: string;
  avatar: string;
  flair?: string;
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  upvotes: number;
  timestamp: string;
  replies?: Comment[];
  isOp?: boolean;
}

export interface PostImage {
  id: string;
  url: string;
  caption?: string;
}

export interface Post {
  id: string;
  subreddit: string;
  subredditIcon: string;
  title: string;
  user: User;
  timestamp: string;
  upvotes: number;
  commentCount: number;
  flair: string;
  images: PostImage[];
  description: string;
  upvoteRatio: number;
}
