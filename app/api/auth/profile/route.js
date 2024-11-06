import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import { getAuthUser } from '@/lib/auth';

export async function PUT(request) {
  try {
    const authUser = getAuthUser(request);
    if (!authUser) return NextResponse.json({ success: false, error: 'Not logged in' }, { status: 401 });

    await connectDB();
    const { name, currentRole, targetRole, targetSector, currentSkills, education } = await request.json();
    const user = await User.findByIdAndUpdate(authUser.id, { name, currentRole, targetRole, targetSector, currentSkills, education }, { new: true });
    return NextResponse.json({ success: true, user: user.toJSON() });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
