import { NextResponse } from 'next/server';
import { SKILL_TOPICS } from '@/lib/constants';

export async function GET(request, { params }) {
  try {
    const { skillName } = await params;
    const key = Object.keys(SKILL_TOPICS).find(k =>
      k.toLowerCase().includes(skillName.toLowerCase()) ||
      skillName.toLowerCase().includes(k.toLowerCase())
    );
    if (!key) return NextResponse.json({ success: false, error: 'No topic sheet found' }, { status: 404 });
    return NextResponse.json({ success: true, skillName: key, data: SKILL_TOPICS[key] });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
