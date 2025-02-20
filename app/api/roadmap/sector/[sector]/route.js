import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Roadmap from '@/lib/models/Roadmap';
import { ROADMAP_TEMPLATES } from '@/lib/constants';

export async function GET(request, { params }) {
  try {
    await connectDB();
    const { sector } = await params;
    const template = ROADMAP_TEMPLATES[sector] || Object.values(ROADMAP_TEMPLATES).find(t =>
      t.sector.toLowerCase() === sector.toLowerCase()
    );
    if (template) return NextResponse.json({ success: true, data: template });

    const roadmap = await Roadmap.findOne({ sector: { $regex: new RegExp(sector, 'i') } });
    if (!roadmap) return NextResponse.json({ success: false, error: 'Roadmap not found for sector' }, { status: 404 });
    return NextResponse.json({ success: true, data: roadmap });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
