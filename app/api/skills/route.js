import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Skill from '@/lib/models/Skill';

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const trending = searchParams.get('trending');
    const sort = searchParams.get('sort') || '-gapScore';
    const limit = parseInt(searchParams.get('limit') || '50');

    const filter = {};
    if (category) filter.category = category;
    if (trending) filter.trending = trending === 'true';

    const skills = await Skill.find(filter).sort(sort).limit(limit);
    return NextResponse.json({ success: true, count: skills.length, data: skills });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const skill = new Skill(body);
    await skill.save();
    return NextResponse.json({ success: true, data: skill }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
