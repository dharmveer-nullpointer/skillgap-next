import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Job from '@/lib/models/Job';

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const sector = searchParams.get('sector');
    const experience = searchParams.get('experience');
    const limit = parseInt(searchParams.get('limit') || '20');

    const filter = { isActive: true };
    if (sector) filter.sector = sector;
    if (experience) filter.experience = experience;

    const jobs = await Job.find(filter).sort('-postedDate').limit(limit);
    return NextResponse.json({ success: true, count: jobs.length, data: jobs });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const job = new Job(body);
    await job.save();
    return NextResponse.json({ success: true, data: job }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
