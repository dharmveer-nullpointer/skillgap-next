import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import { signToken } from '@/lib/auth';

export async function POST(request) {
  try {
    await connectDB();
    const { name, email, password, currentRole, targetSector } = await request.json();
    if (!name || !email || !password)
      return NextResponse.json({ success: false, error: 'Name, email and password are required.' }, { status: 400 });
    if (password.length < 6)
      return NextResponse.json({ success: false, error: 'Password must be at least 6 characters.' }, { status: 400 });

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists)
      return NextResponse.json({ success: false, error: 'Email already registered. Please login.' }, { status: 400 });

    const user = await User.create({ name, email, password, currentRole: currentRole || '', targetSector: targetSector || '' });
    const token = signToken({ id: user._id, email: user.email, name: user.name });

    return NextResponse.json({ success: true, message: 'Account created successfully!', token, user: user.toJSON() }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
