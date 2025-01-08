import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Skill from '@/lib/models/Skill';

export async function GET() {
  try {
    await connectDB();
    const summary = await Skill.aggregate([
      { $group: { _id: '$category', avgDemand: { $avg: '$demandScore' }, avgSupply: { $avg: '$supplyScore' }, avgGap: { $avg: '$gapScore' }, count: { $sum: 1 }, trendingCount: { $sum: { $cond: ['$trending', 1, 0] } } } },
      { $sort: { avgGap: -1 } }
    ]);
    return NextResponse.json({ success: true, data: summary });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
