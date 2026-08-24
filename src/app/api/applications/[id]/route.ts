import { NextRequest, NextResponse } from 'next/server';
import { getApplicationById, updateApplicationStatus } from '@/lib/db';
import { ApplicationStatus } from '@/lib/types';
import { sendEmailNotification, EmailNotificationType } from '@/lib/email';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const app = getApplicationById(id);
    if (!app) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, application: app });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authHeader = req.headers.get('x-admin-token');
    const adminPass = process.env.ADMIN_SECRET || 'WAadmin@2026';

    if (authHeader !== adminPass) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const {
      status,
      notes,
      interviewDate,
      interviewTime,
      interviewTimezone,
      interviewer,
      assignedCivilization,
      sendEmailNotification: shouldSendEmail = true,
    } = body;

    const existing = getApplicationById(id);
    if (!existing) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 });
    }

    // Determine email notification type if status changed
    let emailRecord = undefined;
    if (shouldSendEmail && status && status !== existing.status && existing.email) {
      let emailType: EmailNotificationType | null = null;
      if (status === 'Interview') emailType = 'INTERVIEW';
      else if (status === 'Second Interview') emailType = 'SECOND_INTERVIEW';
      else if (status === 'Accepted') emailType = 'ACCEPTED';
      else if (status === 'Denied') emailType = 'DENIED';

      if (emailType) {
        try {
          emailRecord = await sendEmailNotification({
            type: emailType,
            to: existing.email,
            minecraftUsername: existing.minecraftUsername,
            applicationId: existing.id,
            interviewDate: interviewDate || existing.interviewDate,
            interviewTime: interviewTime || existing.interviewTime,
            interviewTimezone: interviewTimezone || existing.interviewTimezone,
            interviewer: interviewer || existing.interviewer,
            assignedCivilization: assignedCivilization || existing.assignedCivilization,
          });
        } catch (emailErr) {
          console.error('[Email Dispatch Error]:', emailErr);
        }
      }
    }

    const updated = updateApplicationStatus(id, {
      status: status as ApplicationStatus,
      notes,
      interviewDate,
      interviewTime,
      interviewTimezone,
      interviewer,
      assignedCivilization,
      emailRecord,
    });

    return NextResponse.json({
      success: true,
      application: updated,
      emailDispatched: emailRecord ? emailRecord.success : false,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}
