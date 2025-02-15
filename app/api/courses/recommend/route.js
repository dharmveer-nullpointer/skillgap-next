import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Course from '@/lib/models/Course';

export async function POST(request) {
  try {
    await connectDB();
    const { missingSkills, sector } = await request.json();
    if (!missingSkills || missingSkills.length === 0) {
      return NextResponse.json({ success: false, error: 'Missing skills required' }, { status: 400 });
    }
    const courses = await Course.find({
      $or: [{ skills: { $in: missingSkills } }, { sector: sector }]
    }).sort('-relevanceScore -rating').limit(10);
    return NextResponse.json({ success: true, count: courses.length, data: courses });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
