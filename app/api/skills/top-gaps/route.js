import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Skill from '@/lib/models/Skill';

export async function GET() {
  try {
    await connectDB();
    const skills = await Skill.find({ gapScore: { $gt: 0 } }).sort('-gapScore').limit(10);
    return NextResponse.json({ success: true, data: skills });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
