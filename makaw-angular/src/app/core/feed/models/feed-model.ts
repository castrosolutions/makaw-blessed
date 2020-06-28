export interface Comment {
  content: string;
  owner: string;
  author: string;
  date: number;
}

export interface Like {
  uid: string;
}

export interface Message {
  content: string;
  postId: string;
  owner: string;
  author: string;
  date: number;
}
export interface Post {
  id: string;
  author: string;
  owner: string;
  date: number;
  title: string;
  content: string;
}
