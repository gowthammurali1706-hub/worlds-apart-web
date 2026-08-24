import { NextRequest, NextResponse } from 'next/server';
import { createApplication, getAllApplications, updateApplicationStatus } from '@/lib/db';
import { sendDiscordNotification } from '@/lib/discord';
import { sendEmailNotification } from '@/lib/email';

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('x-admin-token');
    const adminPass = process.env.ADMIN_SECRET || 'WAadmin@2026';

    if (authHeader !== adminPass) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const applications = getAllApplications();
    return NextResponse.json({ success: true, applications });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { answers } = body;

    if (!answers) {
      return NextResponse.json({ success: false, message: 'Missing application answers' }, { status: 400 });
    }

    // Required fields validation
    const minecraftUsername = (answers.q1_minecraft_username || '').trim();
    const discordUsername = (answers.q2_discord_username || '').trim();
    const age = parseInt(answers.q3_age, 10);
    const countryTimeZone = (answers.q4_country_timezone || '').trim();
    const hoursPerWeek = parseInt(answers.q5_hours_per_week, 10);
    const email = (answers.q25_email || answers.email || '').trim();

    if (!minecraftUsername || !discordUsername || isNaN(age) || !countryTimeZone || isNaN(hoursPerWeek) || !email) {
      return NextResponse.json(
        { success: false, message: 'Please complete all required fields including your contact email address.' },
        { status: 400 }
      );
    }

    // Create record in persistent DB
    const newRecord = createApplication({
      minecraftUsername,
      discordUsername,
      email,
      age,
      countryTimeZone,
      hoursPerWeek,
      answers,
    });

    // 1. Dispatch Email #1: Application Received — Under Review
    let emailNotified = false;
    try {
      const emailRecord = await sendEmailNotification({
        type: 'RECEIVED',
        to: email,
        minecraftUsername,
        applicationId: newRecord.id,
      });
      emailNotified = emailRecord.success;
      updateApplicationStatus(newRecord.id, { emailRecord });
    } catch (emailError) {
      console.error('[Email Dispatch Failed]:', emailError);
    }

    // 2. Dispatch Discord Webhook Notification to staff channel 1541427034805370930
    let discordNotified = false;
    try {
      discordNotified = await sendDiscordNotification(newRecord);
    } catch (discordError) {
      console.error('[Discord Dispatch Failed]:', discordError);
    }

    return NextResponse.json({
      success: true,
      applicationId: newRecord.id,
      message: 'Citizenship application filed successfully',
      discordNotified,
      emailNotified,
    });
  } catch (error: any) {
    console.error('Error submitting application:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'An unexpected error occurred while saving your application.' },
      { status: 500 }
    );
  }
}
