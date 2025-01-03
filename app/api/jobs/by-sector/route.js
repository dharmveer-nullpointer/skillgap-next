import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Job from '@/lib/models/Job';

export async function GET() {
  try {
    await connectDB();
    const sectors = await Job.aggregate([
      { $group: { _id: '$sector', count: { $sum: '$openings' }, avgSalary: { $avg: '$avgSalary' } } },
      { $sort: { count: -1 } }
    ]);
    return NextResponse.json({ success: true, data: sectors });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
