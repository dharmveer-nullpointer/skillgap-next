import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Skill from '@/lib/models/Skill';
import Job from '@/lib/models/Job';
import Course from '@/lib/models/Course';

export async function GET() {
  try {
    await connectDB();
    const [totalSkills, totalJobs, totalCourses, categoryGaps, trendingSkills] = await Promise.all([
      Skill.countDocuments(),
      Job.countDocuments({ isActive: true }),
      Course.countDocuments(),
      Skill.aggregate([{ $group: { _id: '$category', avgGap: { $avg: '$gapScore' }, count: { $sum: 1 } } }, { $sort: { avgGap: -1 } }]),
      Skill.find({ trending: true }).sort('-gapScore').limit(6)
    ]);
    return NextResponse.json({ success: true, data: { stats: { totalSkills, totalJobs, totalCourses }, categoryGaps, trendingSkills } });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
