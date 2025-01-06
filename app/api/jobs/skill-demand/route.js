import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Job from '@/lib/models/Job';

export async function GET() {
  try {
    await connectDB();
    const demand = await Job.aggregate([
      { $unwind: '$requiredSkills' },
      { $group: { _id: '$requiredSkills', count: { $sum: 1 }, sectors: { $addToSet: '$sector' }, avgSalary: { $avg: '$avgSalary' } } },
      { $sort: { count: -1 } },
      { $limit: 20 }
    ]);
    return NextResponse.json({ success: true, data: demand });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
