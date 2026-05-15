import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: sessionId } = await params;
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 });
    }

    const uploadDir = path.join(process.cwd(), 'uploads', sessionId);
    const filePath = path.join(uploadDir, file.name);

    // Ensure directory exists (just in case)
    await fs.mkdir(uploadDir, { recursive: true });

    // Validate extension
    const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.mp4', '.mov'];
    const fileExt = path.extname(file.name).toLowerCase();
    
    if (!allowedExtensions.includes(fileExt)) {
      return NextResponse.json({ success: false, error: 'Formato de arquivo não suportado' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(filePath, buffer);

    return NextResponse.json({ success: true, fileName: file.name });
  } catch (error) {
    console.error('Failed to upload file:', error);
    return NextResponse.json({ success: false, error: 'Failed to upload file' }, { status: 500 });
  }
}
