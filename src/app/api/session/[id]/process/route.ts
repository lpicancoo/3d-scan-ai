import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: sessionId } = await params;
    const uploadDir = path.join(process.cwd(), 'uploads', sessionId);
    const framesDir = path.join(uploadDir, 'frames');

    // Check if FFmpeg is installed
    try {
      await execAsync('ffmpeg -version');
    } catch (e) {
      return NextResponse.json({ 
        success: false, 
        error: 'FFmpeg não está instalado no sistema. Por favor, instale o FFmpeg para habilitar a extração de frames.' 
      }, { status: 500 });
    }

    // Read files in session directory
    const files = await fs.readdir(uploadDir);
    const videoFiles = files.filter(f => f.endsWith('.mp4') || f.endsWith('.mov'));

    if (videoFiles.length === 0) {
      return NextResponse.json({ success: true, message: 'Nenhum vídeo encontrado para processar.', frames: [] });
    }

    for (const video of videoFiles) {
      const videoPath = path.join(uploadDir, video);
      const outputPattern = path.join(framesDir, `${path.parse(video).name}_frame_%03d.jpg`);

      // Extract 1 frame per second (fps=1)
      const command = `ffmpeg -i "${videoPath}" -vf fps=1 "${outputPattern}"`;
      
      try {
        await execAsync(command);
      } catch (error) {
        console.error(`Failed to process video ${video}:`, error);
        // We continue with other videos if one fails
      }
    }

    // Read extracted frames
    const frames = await fs.readdir(framesDir);
    const frameUrls = frames.map(f => `/api/session/${sessionId}/frames/${f}`);

    return NextResponse.json({ success: true, frames: frameUrls });
  } catch (error) {
    console.error('Failed to process session:', error);
    return NextResponse.json({ success: false, error: 'Failed to process session' }, { status: 500 });
  }
}
