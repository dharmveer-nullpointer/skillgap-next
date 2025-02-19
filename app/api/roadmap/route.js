import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Roadmap from '@/lib/models/Roadmap';
import { ROADMAP_TEMPLATES } from '@/lib/constants';

export async function GET() {
  try {
    await connectDB();
    const roadmaps = await Roadmap.find().select('skillName sector totalWeeks difficulty outcomeJobs');
    return NextResponse.json({ success: true, data: roadmaps });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
