import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ success: true, message: 'Live fetch not available in Next.js serverless mode. Use the seed script instead.' });
}