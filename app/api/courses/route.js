import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Course from '@/lib/models/Course';

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const sector = searchParams.get('sector');
    const difficulty = searchParams.get('difficulty');
    const type = searchParams.get('type');
    const skill = searchParams.get('skill');
    const limit = parseInt(searchParams.get('limit') || '20');

    const filter = {};
    if (sector) filter.sector = sector;
    if (difficulty) filter.difficulty = difficulty;
    if (type) filter.type = type;
    if (skill) filter.skills = { $in: [skill] };

    const courses = await Course.find(filter).sort('-relevanceScore -rating').limit(limit);
    return NextResponse.json({ success: true, count: courses.length, data: courses });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const course = new Course(body);
    await course.save();
    return NextResponse.json({ success: true, data: course }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
