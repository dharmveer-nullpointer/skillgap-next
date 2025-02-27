import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Progress from '@/lib/models/Progress';
import { SKILL_TOPICS } from '@/lib/constants';

export async function GET(request, { params }) {
  try {
    await connectDB();
    const { userId, skillName } = await params;
    let progress = await Progress.findOne({ userId, skillName: { $regex: new RegExp(skillName, 'i') } });

    if (!progress) {
      const key = Object.keys(SKILL_TOPICS).find(k =>
        k.toLowerCase().includes(skillName.toLowerCase()) ||
        skillName.toLowerCase().includes(k.toLowerCase())
      );
      if (!key) return NextResponse.json({ success: false, error: 'Skill not found' }, { status: 404 });

      const sectorMap = { 'Machine Learning': 'AI/ML', 'Cybersecurity': 'Cybersecurity', 'Data Science': 'Data Science', 'Cloud': 'Cloud', 'Green Energy': 'Green Energy' };
      progress = new Progress({
        userId, skillName: key, sector: sectorMap[key] || 'Other',
        topics: SKILL_TOPICS[key].map(topic => ({
          name: topic.name,
          subtopics: topic.subtopics.map(sub => ({ name: sub, completed: false }))
        }))
      });
      await progress.save();
    }

    return NextResponse.json({ success: true, data: progress });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
