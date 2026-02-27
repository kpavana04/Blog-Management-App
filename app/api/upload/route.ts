import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs/promises';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('image');
  if (!file || typeof file === 'string') {
    return NextResponse.json({ error: 'No image uploaded' }, { status: 400 });
  }


  const buffer = Buffer.from(await file.arrayBuffer());
  const ext = file.name.split('.').pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`; //to prevent duplicate file names | filename contains the curr timestamp - timestamp+random=unique
  const uploadDir = path.join(process.cwd(), 'public', 'uploads');
  await fs.mkdir(uploadDir, { recursive: true }); // fs.mkdir() = asynchronous. takes time to create a folder | safe : if folder already exists -> dont throw an error, if parent folders are missing -> create them too
  const filePath = path.join(uploadDir, fileName);
  await fs.writeFile(filePath, buffer); //save the file to be able to open it in the browser
  return NextResponse.json({ url: `/uploads/${fileName}` });
}

//uploadDir = C:/Users/Pavana/Blog-Management-Application
//fileName = 1708888890000-x8k3jh2.png
//filePath = uploadDir + fileName

//Date.now to prevent overwriting-> 2 users upload at the same time, same image -> overwriting
