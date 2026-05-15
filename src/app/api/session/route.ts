import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

export async function POST() {
  try {
    const sessionId = crypto.randomUUID();
    const uploadDir = path.join(process.cwd(), 'uploads', sessionId);
    
    // Create session directory and frames directory
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.mkdir(path.join(uploadDir, 'frames'), { recursive: true });

    return NextResponse.json({ success: true, sessionId });
  } catch (error) {
    console.error('Failed to create session:', error);
    return NextResponse.json({ success: false, error: 'Failed to create session' }, { status: 500 });
  }
}
