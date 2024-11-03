import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import { signToken } from '@/lib/auth';

export async function POST(request) {
  try {
    await connectDB();
    const { email, password } = await request.json();
    if (!email || !password)
      return NextResponse.json({ success: false, error: 'Email and password are required.' }, { status: 400 });

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user)
      return NextResponse.json({ success: false, error: 'No account found with this email.' }, { status: 400 });

    const match = await user.comparePassword(password);
    if (!match)
      return NextResponse.json({ success: false, error: 'Incorrect password.' }, { status: 400 });

    user.lastLogin = new Date();
    await user.save();
    const token = signToken({ id: user._id, email: user.email, name: user.name });

    return NextResponse.json({ success: true, message: 'Login successful!', token, user: user.toJSON() });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
