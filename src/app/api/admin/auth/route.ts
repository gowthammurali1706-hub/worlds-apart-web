import { NextRequest, NextResponse } from 'next/server';
import { getApplicationStats } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const { passcode } = await req.json();
    const adminPass = process.env.ADMIN_SECRET || 'WAadmin@2026';

    if (passcode !== adminPass) {
      return NextResponse.json({ success: false, message: 'Invalid administrative security passcode.' }, { status: 401 });
    }

    const stats = getApplicationStats();
    return NextResponse.json({ success: true, token: adminPass, stats });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
