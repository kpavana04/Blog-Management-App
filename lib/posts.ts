import fs from 'fs';
import path from 'path';

export type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
  category: string;
  createdAt: string;
}

const DATA_PATH = path.join(process.cwd(), 'lib', 'posts-data.json');

function readPosts(): Post[] {
  try {
    const data = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writePosts(posts: Post[]) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(posts, null, 2), 'utf-8');
}


export const getAllPosts = (): Post[] => readPosts();

export const addPost = (data: Omit<Post, 'id' | 'createdAt'>): Post => {
  const posts = readPosts();
  const newPost: Post = {
    ...data,
    id: Date.now(),
    createdAt: new Date().toISOString(),
  };
  posts.unshift(newPost);
  writePosts(posts);
  return newPost;
};

export const getPostById = (id: number): Post | undefined => {
  const posts = readPosts();
  return posts.find(p => p.id === id);
};

export const removePost = (id: number): boolean => {
  const posts = readPosts();
  const idx = posts.findIndex(p => p.id === id);
  if (idx === -1) return false;
  posts.splice(idx, 1);
  writePosts(posts);
  return true;
};