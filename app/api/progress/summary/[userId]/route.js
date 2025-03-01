import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Progress from '@/lib/models/Progress';

export async function GET(request, { params }) {
  try {
    await connectDB();
    const { userId } = await params;
    const allProgress = await Progress.find({ userId }).select('skillName sector percentComplete completedTopics totalTopics lastUpdated');
    return NextResponse.json({ success: true, data: allProgress });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
