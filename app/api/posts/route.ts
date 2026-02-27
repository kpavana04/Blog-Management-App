import { NextResponse } from 'next/server'; 
import { getAllPosts, addPost } from '@/lib/posts';

// GET /api/posts — fetch all blog posts
export async function GET() {
  const posts = getAllPosts();
  return NextResponse.json(posts);
}

// POST /api/posts — create a new blog post
export async function POST(request: Request) {
  const body = await request.json(); //body -> js object
  if (!body.title || !body.content) {
    return NextResponse.json(
      { error: 'Title and content are required' },
      { status: 400 }
    );
  }
  const newPost = addPost({
    title: body.title,
    content: body.content,
    author: body.author || 'Anonymous',
    category: body.category || 'General',
  });
  return NextResponse.json(newPost, { status: 201 });
}