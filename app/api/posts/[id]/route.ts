import { NextRequest, NextResponse } from 'next/server'; 
import { getPostById, removePost } from '@/lib/posts';

// GET /api/posts/[id] — fetch a single blog post by ID
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;   //extract id from url
  const postId = parseInt(id);  //convert id to number   "5" → 5
  const post = getPostById(postId);  //find post (fetch post by id) ->  getPostById(5)  
  console.log('GET /api/posts/[id]', { id, postId, found: !!post });
  if (!post) {
    return NextResponse.json({ error: 'Post not found', id, postId }, { status: 404 });
  } //if not found, post = undefined -> return 404
  return NextResponse.json(post);  //return json -> post = { id: 5, title: "Something" }
}

/*structure:
Receive request

Validate input

Convert data type

Fetch data

Handle error

Return response
eg:
Takes "5"

Converts to number

Searches bookshelf

If book missing → says "Not found"

If found → gives book


Client → /api/posts/5
        ↓
Next.js extracts id = "5"
        ↓
Convert to number
        ↓
Find post
        ↓
If not found → 404
If found → return JSON*/

// DELETE /api/posts/[id] — delete a blog post by ID
export async function DELETE(
  _request: NextRequest,   
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const postId = parseInt(id);
  const success = removePost(postId);
  if (!success) {
    return NextResponse.json({ error: 'Post not found' }, { status: 404 });
  }
  return NextResponse.json({ message: 'Post deleted successfully' });
}

/*
async: 
  params -> async. might fetch from db. might call ext APIs
_request: NextRequest
  contains headers, cookies, url, body
  _ -> not using this variable | //“Whenever you create a route function, I will send you the request object.” | “Yes, I know this variable exists, but I’m intentionally not using it.” It silences the warning.
  
  */ 