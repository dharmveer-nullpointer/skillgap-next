import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Skill from '@/lib/models/Skill';
import Job from '@/lib/models/Job';

export async function GET(request, { params }) {
  try {
    await connectDB();
    const { sector } = await params;
    const skills = await Skill.find({ category: sector }).sort('-demandScore');
    const jobs = await Job.find({ sector }).sort('-postedDate').limit(10);
    return NextResponse.json({ success: true, data: { skills, jobs } });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
