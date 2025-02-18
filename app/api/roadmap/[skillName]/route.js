import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Roadmap from '@/lib/models/Roadmap';
import { ROADMAP_TEMPLATES } from '@/lib/constants';

export async function GET(request, { params }) {
  try {
    await connectDB();
    const { skillName } = await params;
    let roadmap = await Roadmap.findOne({ skillName: { $regex: new RegExp(skillName, 'i') } });
    if (!roadmap) {
      const template = Object.values(ROADMAP_TEMPLATES).find(t =>
        t.skillName.toLowerCase().includes(skillName.toLowerCase()) ||
        skillName.toLowerCase().includes(t.sector.toLowerCase())
      );
      if (template) return NextResponse.json({ success: true, data: template, source: 'template' });
      return NextResponse.json({ success: false, error: 'Roadmap not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: roadmap, source: 'database' });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
