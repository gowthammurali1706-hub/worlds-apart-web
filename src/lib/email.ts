import nodemailer from 'nodemailer';
import { EmailDispatchRecord } from './types';

export type EmailNotificationType =
  | 'RECEIVED'
  | 'INTERVIEW'
  | 'ACCEPTED'
  | 'DENIED'
  | 'SECOND_INTERVIEW';

export interface EmailParams {
  type: EmailNotificationType;
  to: string;
  minecraftUsername: string;
  applicationId: string;
  interviewDate?: string;
  interviewTime?: string;
  interviewTimezone?: string;
  interviewer?: string;
  assignedCivilization?: string;
}

// Transporter configuration (Resilient to unconfigured SMTP in local dev)
function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT) || 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (host && user && pass) {
    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }

  return null;
}

export async function sendEmailNotification(params: EmailParams): Promise<EmailDispatchRecord> {
  const discordInvite =
    process.env.NEXT_PUBLIC_DISCORD_INVITE_URL || 'https://discord.gg/MKTYwmcWXE';
  const fromEmail = process.env.SMTP_FROM || '"Worlds Apart Staff" <noreply@worldsapart.net>';

  let subject = '';
  let plainText = '';
  let htmlContent = '';

  const {
    type,
    to,
    minecraftUsername,
    applicationId,
    interviewDate = 'To be scheduled with staff',
    interviewTime = 'Flexible',
    interviewTimezone = 'Your Local Time',
    interviewer = 'Worlds Apart Admissions Council',
    assignedCivilization = 'To be assigned upon arrival',
  } = params;

  switch (type) {
    case 'RECEIVED': {
      subject = 'Worlds Apart — Application Received';
      plainText = `Hello ${minecraftUsername},

Your application to join Worlds Apart has been successfully submitted.

Application Status: UNDER REVIEW

Our staff team will now review your application. We look at every application individually, so please allow some time for the review process.

If your application is incomplete or requires clarification, we may ask you to refile or provide additional information.

What happens next?

01 — Review
Our staff will review your application.

02 — Interview
If your application passes the initial review, you'll receive an interview invitation through email.

03 — Verdict
Following the interview, you'll receive your final application decision.

You don't need to do anything right now. Please keep an eye on your email and Discord for further communication.

Application ID: ${applicationId}

Thank you for your interest in Worlds Apart.

Two worlds. One civilization. Your story begins here.

— Worlds Apart Staff`;

      htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #030407; color: #f1f5f9; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #070c18; border: 1px solid rgba(56, 189, 248, 0.3); border-radius: 16px; padding: 32px; box-shadow: 0 10px 40px rgba(0,0,0,0.8); }
    .header { border-bottom: 1px solid rgba(56, 189, 248, 0.2); padding-bottom: 20px; margin-bottom: 24px; }
    .brand { font-size: 24px; font-weight: 800; letter-spacing: 2px; color: #ffffff; }
    .brand span { color: #38bdf8; }
    .badge { display: inline-block; padding: 4px 12px; background: rgba(56, 189, 248, 0.15); border: 1px solid rgba(56, 189, 248, 0.4); border-radius: 9999px; font-size: 11px; font-family: monospace; color: #7dd3fc; text-transform: uppercase; margin-top: 8px; }
    .greeting { font-size: 18px; color: #ffffff; margin-bottom: 16px; font-weight: 600; }
    .status-card { background: #0c1428; border-left: 4px solid #38bdf8; padding: 16px; border-radius: 8px; margin: 20px 0; }
    .status-title { font-size: 11px; font-family: monospace; text-transform: uppercase; color: #94a3b8; letter-spacing: 1px; }
    .status-val { font-size: 18px; font-weight: 800; color: #38bdf8; margin-top: 4px; font-family: monospace; }
    .step-box { background: #050812; border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 14px; margin-bottom: 10px; }
    .step-num { color: #38bdf8; font-family: monospace; font-weight: bold; }
    .footer { margin-top: 32px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.08); font-size: 12px; color: #64748b; font-family: monospace; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">WORLDS <span>APART</span></div>
      <div class="badge">IMMIGRATION DOSSIER TRANSMISSION</div>
    </div>
    
    <div class="greeting">Hello ${minecraftUsername},</div>
    
    <p style="color: #cbd5e1; line-height: 1.6;">Your application to join Worlds Apart has been successfully submitted.</p>
    
    <div class="status-card">
      <div class="status-title">Current Application Status</div>
      <div class="status-val">UNDER REVIEW</div>
    </div>

    <p style="color: #94a3b8; font-size: 14px; line-height: 1.6;">Our staff team will now review your application. We look at every application individually, so please allow some time for the review process.</p>
    <p style="color: #94a3b8; font-size: 14px; line-height: 1.6;">If your application is incomplete or requires clarification, we may ask you to refile or provide additional information.</p>

    <h3 style="color: #ffffff; font-size: 15px; margin-top: 24px; letter-spacing: 1px;">WHAT HAPPENS NEXT?</h3>

    <div class="step-box">
      <span class="step-num">01 — Review</span>
      <div style="color: #cbd5e1; font-size: 13px; margin-top: 4px;">Our staff will review your application.</div>
    </div>

    <div class="step-box">
      <span class="step-num">02 — Interview</span>
      <div style="color: #cbd5e1; font-size: 13px; margin-top: 4px;">If your application passes initial review, you'll receive an interview invitation through email.</div>
    </div>

    <div class="step-box">
      <span class="step-num">03 — Verdict</span>
      <div style="color: #cbd5e1; font-size: 13px; margin-top: 4px;">Following the interview, you'll receive your final application decision.</div>
    </div>

    <p style="color: #94a3b8; font-size: 13px; margin-top: 20px; line-height: 1.5;">You don't need to do anything right now. Please keep an eye on your email and Discord for further communication.</p>

    <div style="background: #020617; padding: 12px 16px; border-radius: 8px; font-family: monospace; font-size: 13px; color: #7dd3fc; margin: 20px 0;">
      Application ID: <strong style="color: #ffffff;">${applicationId}</strong>
    </div>

    <p style="color: #cbd5e1; font-style: italic; margin-top: 24px;">"Two worlds. One civilization. Your story begins here."</p>

    <div class="footer">
      — Worlds Apart Staff<br>
      Official Discord: <a href="${discordInvite}" style="color: #38bdf8; text-decoration: none;">${discordInvite}</a>
    </div>
  </div>
</body>
</html>`;
      break;
    }

    case 'INTERVIEW': {
      subject = 'Worlds Apart — Interview Appointment';
      plainText = `Hello ${minecraftUsername},

We're pleased to inform you that your Worlds Apart application has passed the initial review.

Your next step is the interview.

🎙️ Interview Details

Date: ${interviewDate}
Time: ${interviewTime}
Time Zone: ${interviewTimezone}
Location: Worlds Apart Discord
Interviewer: ${interviewer}

Please join the Discord server a few minutes before your scheduled time and make sure you have a working microphone.

During the interview, we'll discuss:

• Your application
• Worlds Apart rules
• Civilization gameplay
• Roleplay and player interaction
• Proximity voice chat
• Your expectations for the server

Important:
Please make sure you can attend at the scheduled time. If you cannot attend, contact the staff team as soon as possible so we can arrange another appointment.

Discord: ${discordInvite}

We look forward to speaking with you.

— Worlds Apart Staff

Your application brought you this far. Now, let's see where you belong.`;

      htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #030407; color: #f1f5f9; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #070c18; border: 1px solid rgba(56, 189, 248, 0.4); border-radius: 16px; padding: 32px; box-shadow: 0 10px 40px rgba(0,0,0,0.85); }
    .brand { font-size: 24px; font-weight: 800; letter-spacing: 2px; color: #ffffff; border-bottom: 1px solid rgba(56, 189, 248, 0.2); padding-bottom: 16px; margin-bottom: 24px; }
    .brand span { color: #38bdf8; }
    .details-card { background: #0b1428; border: 1px solid rgba(56, 189, 248, 0.4); padding: 20px; border-radius: 12px; margin: 20px 0; }
    .detail-row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 14px; }
    .detail-label { color: #94a3b8; font-family: monospace; }
    .detail-val { color: #ffffff; font-weight: 600; }
    .button { display: inline-block; background: linear-gradient(135deg, #0284c7, #38bdf8); color: #020617; font-weight: 800; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-family: monospace; font-size: 13px; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="brand">WORLDS <span>APART</span></div>
    
    <div style="font-size: 18px; color: #ffffff; font-weight: 600; margin-bottom: 12px;">Hello ${minecraftUsername},</div>
    <p style="color: #cbd5e1; line-height: 1.6;">We're pleased to inform you that your Worlds Apart application has passed the initial review.</p>
    <p style="color: #38bdf8; font-weight: bold;">Your next step is the interview.</p>

    <div class="details-card">
      <div style="font-size: 13px; font-family: monospace; color: #38bdf8; margin-bottom: 12px; font-weight: bold;">🎙️ INTERVIEW DETAILS</div>
      <div class="detail-row"><span class="detail-label">Date:</span><span class="detail-val">${interviewDate}</span></div>
      <div class="detail-row"><span class="detail-label">Time:</span><span class="detail-val">${interviewTime}</span></div>
      <div class="detail-row"><span class="detail-label">Time Zone:</span><span class="detail-val">${interviewTimezone}</span></div>
      <div class="detail-row"><span class="detail-label">Location:</span><span class="detail-val">Worlds Apart Discord</span></div>
      <div class="detail-row"><span class="detail-label">Interviewer:</span><span class="detail-val">${interviewer}</span></div>
    </div>

    <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">Please join the Discord server a few minutes before your scheduled time and make sure you have a working microphone.</p>

    <div style="background: #050914; padding: 16px; border-radius: 8px; margin: 16px 0; font-size: 13px; color: #cbd5e1; line-height: 1.6;">
      <strong style="color: #ffffff;">During the interview, we'll discuss:</strong><br>
      • Your application<br>
      • Worlds Apart rules<br>
      • Civilization gameplay<br>
      • Roleplay and player interaction<br>
      • Proximity voice chat<br>
      • Your expectations for the server
    </div>

    <p style="color: #f87171; font-size: 13px; line-height: 1.5;"><strong>Important:</strong> Please make sure you can attend at the scheduled time. If you cannot attend, contact the staff team as soon as possible so we can arrange another appointment.</p>

    <a href="${discordInvite}" class="button">JOIN DISCORD FOR INTERVIEW →</a>

    <p style="color: #94a3b8; font-style: italic; font-size: 14px; margin-top: 24px;">"Your application brought you this far. Now, let's see where you belong."</p>

    <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.08); font-size: 12px; color: #64748b; font-family: monospace;">
      — Worlds Apart Staff • Application ID: ${applicationId}
    </div>
  </div>
</body>
</html>`;
      break;
    }

    case 'ACCEPTED': {
      subject = 'Worlds Apart — Application Accepted';
      plainText = `Hello ${minecraftUsername},

Congratulations.

Your application and interview have been reviewed by the Worlds Apart staff team, and we're pleased to inform you that you have been ACCEPTED into Worlds Apart.

🏛️ Your Citizenship

Status: ACCEPTED
Civilization: ${assignedCivilization}

Your next step is to join the Discord and follow the instructions provided by the staff team.

Before entering the server, please make sure you have:

✓ Read and understood the Worlds Apart rules
✓ Joined the official Discord
✓ Installed the required mods
✓ Enabled proximity voice chat
✓ Completed any remaining onboarding requirements

Discord: ${discordInvite}

Welcome to Worlds Apart.

The application is over.

Now your story begins.

— Worlds Apart Staff`;

      htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #030407; color: #f1f5f9; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #070c18; border: 1px solid rgba(52, 211, 153, 0.4); border-radius: 16px; padding: 32px; box-shadow: 0 10px 40px rgba(0,0,0,0.85); }
    .brand { font-size: 24px; font-weight: 800; letter-spacing: 2px; color: #ffffff; border-bottom: 1px solid rgba(52, 211, 153, 0.2); padding-bottom: 16px; margin-bottom: 24px; }
    .brand span { color: #34d399; }
    .accepted-box { background: #061a12; border: 1px solid #059669; padding: 20px; border-radius: 12px; margin: 20px 0; text-align: center; }
    .accepted-title { font-size: 12px; font-family: monospace; color: #6ee7b7; letter-spacing: 2px; }
    .accepted-hero { font-size: 24px; font-weight: 900; color: #34d399; margin-top: 6px; letter-spacing: 1px; }
    .checklist { background: #050a14; padding: 16px; border-radius: 8px; margin: 20px 0; font-size: 13px; color: #cbd5e1; line-height: 1.8; }
    .button { display: inline-block; background: linear-gradient(135deg, #059669, #34d399); color: #020617; font-weight: 800; text-decoration: none; padding: 12px 28px; border-radius: 8px; font-family: monospace; font-size: 14px; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="brand">WORLDS <span>APART</span></div>
    
    <div style="font-size: 18px; color: #ffffff; font-weight: 600; margin-bottom: 12px;">Hello ${minecraftUsername},</div>
    <div style="font-size: 22px; font-weight: 800; color: #34d399; margin-bottom: 16px;">Congratulations.</div>

    <p style="color: #cbd5e1; line-height: 1.6;">Your application and interview have been reviewed by the Worlds Apart staff team, and we're pleased to inform you that you have been <strong>ACCEPTED</strong> into Worlds Apart.</p>

    <div class="accepted-box">
      <div class="accepted-title">🏛️ CITIZENSHIP DECREE</div>
      <div class="accepted-hero">STATUS: ACCEPTED</div>
      <div style="color: #e2e8f0; font-size: 14px; margin-top: 8px;">Civilization: <strong>${assignedCivilization}</strong></div>
    </div>

    <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">Your next step is to join the Discord and follow the instructions provided by the staff team.</p>

    <div class="checklist">
      <strong style="color: #ffffff; display: block; margin-bottom: 6px;">Before entering the server, please make sure you have:</strong>
      ✓ Read and understood the Worlds Apart rules<br>
      ✓ Joined the official Discord<br>
      ✓ Installed the required mods<br>
      ✓ Enabled proximity voice chat<br>
      ✓ Completed any remaining onboarding requirements
    </div>

    <div style="text-align: center;">
      <a href="${discordInvite}" class="button">ENTER OFFICIAL DISCORD →</a>
    </div>

    <p style="color: #e2e8f0; font-weight: bold; font-size: 16px; margin-top: 24px;">Welcome to Worlds Apart.</p>
    <p style="color: #94a3b8; font-style: italic; line-height: 1.5;">The application is over.<br>Now your story begins.</p>

    <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.08); font-size: 12px; color: #64748b; font-family: monospace;">
      — Worlds Apart Staff • Application ID: ${applicationId}
    </div>
  </div>
</body>
</html>`;
      break;
    }

    case 'DENIED': {
      subject = 'Worlds Apart — Application Decision';
      plainText = `Hello ${minecraftUsername},

Thank you for taking the time to apply to Worlds Apart and participate in the interview process.

After reviewing your application and interview, the staff team has decided that we are unable to accept your application at this time.

Application Status: NOT ACCEPTED

This decision does not necessarily mean that you cannot join Worlds Apart in the future. Depending on the circumstances of your application, you may be able to reapply after the applicable waiting period.

If you are eligible to reapply, we encourage you to use the feedback from your application and interview to strengthen your next application.

Thank you again for your interest in Worlds Apart.

— Worlds Apart Staff

Every civilization has its gates. Not every journey ends at the first one.`;

      htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #030407; color: #f1f5f9; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #070c18; border: 1px solid rgba(148, 163, 184, 0.3); border-radius: 16px; padding: 32px; box-shadow: 0 10px 40px rgba(0,0,0,0.85); }
    .brand { font-size: 24px; font-weight: 800; letter-spacing: 2px; color: #ffffff; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 16px; margin-bottom: 24px; }
    .brand span { color: #94a3b8; }
    .status-card { background: #111420; border-left: 4px solid #64748b; padding: 16px; border-radius: 8px; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="brand">WORLDS <span>APART</span></div>
    
    <div style="font-size: 18px; color: #ffffff; font-weight: 600; margin-bottom: 12px;">Hello ${minecraftUsername},</div>

    <p style="color: #cbd5e1; line-height: 1.6;">Thank you for taking the time to apply to Worlds Apart and participate in the interview process.</p>
    <p style="color: #cbd5e1; line-height: 1.6;">After reviewing your application and interview, the staff team has decided that we are unable to accept your application at this time.</p>

    <div class="status-card">
      <div style="font-size: 11px; font-family: monospace; color: #94a3b8; text-transform: uppercase;">Application Status</div>
      <div style="font-size: 18px; font-weight: bold; color: #cbd5e1; font-family: monospace; margin-top: 4px;">NOT ACCEPTED</div>
    </div>

    <p style="color: #94a3b8; font-size: 14px; line-height: 1.6;">This decision does not necessarily mean that you cannot join Worlds Apart in the future. Depending on the circumstances of your application, you may be able to reapply after the applicable waiting period.</p>
    <p style="color: #94a3b8; font-size: 14px; line-height: 1.6;">If you are eligible to reapply, we encourage you to use the feedback from your application and interview to strengthen your next application.</p>

    <p style="color: #cbd5e1; margin-top: 24px;">Thank you again for your interest in Worlds Apart.</p>

    <p style="color: #64748b; font-style: italic; font-size: 14px; margin-top: 24px;">"Every civilization has its gates. Not every journey ends at the first one."</p>

    <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.08); font-size: 12px; color: #64748b; font-family: monospace;">
      — Worlds Apart Staff • Application ID: ${applicationId}
    </div>
  </div>
</body>
</html>`;
      break;
    }

    case 'SECOND_INTERVIEW': {
      subject = 'Worlds Apart — Second Interview Required';
      plainText = `Hello ${minecraftUsername},

Thank you for completing your Worlds Apart interview.

After reviewing your application and interview, the staff team would like to speak with you once more before making a final decision.

Application Status: SECOND INTERVIEW

This is not a rejection. We simply need some additional information before reaching a final verdict.

🎙️ Second Interview

Date: ${interviewDate}
Time: ${interviewTime}
Time Zone: ${interviewTimezone}
Location: Worlds Apart Discord

Please join the Discord server at the scheduled time with a working microphone.

Discord: ${discordInvite}

— Worlds Apart Staff`;

      htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #030407; color: #f1f5f9; margin: 0; padding: 24px; }
    .container { max-width: 600px; margin: 0 auto; background: #070c18; border: 1px solid rgba(56, 189, 248, 0.4); border-radius: 16px; padding: 32px; box-shadow: 0 10px 40px rgba(0,0,0,0.85); }
    .brand { font-size: 24px; font-weight: 800; letter-spacing: 2px; color: #ffffff; border-bottom: 1px solid rgba(56, 189, 248, 0.2); padding-bottom: 16px; margin-bottom: 24px; }
    .brand span { color: #38bdf8; }
    .details-card { background: #0b1428; border: 1px solid rgba(56, 189, 248, 0.4); padding: 20px; border-radius: 12px; margin: 20px 0; }
    .detail-row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.05); font-size: 14px; }
    .detail-label { color: #94a3b8; font-family: monospace; }
    .detail-val { color: #ffffff; font-weight: 600; }
    .button { display: inline-block; background: linear-gradient(135deg, #0284c7, #38bdf8); color: #020617; font-weight: 800; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-family: monospace; font-size: 13px; margin: 20px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="brand">WORLDS <span>APART</span></div>
    
    <div style="font-size: 18px; color: #ffffff; font-weight: 600; margin-bottom: 12px;">Hello ${minecraftUsername},</div>
    <p style="color: #cbd5e1; line-height: 1.6;">Thank you for completing your Worlds Apart interview.</p>
    <p style="color: #cbd5e1; line-height: 1.6;">After reviewing your application and interview, the staff team would like to speak with you once more before making a final decision.</p>

    <div style="background: #111c34; border-left: 4px solid #38bdf8; padding: 14px; border-radius: 8px; margin: 16px 0;">
      <div style="font-size: 11px; font-family: monospace; color: #7dd3fc; text-transform: uppercase;">Application Status</div>
      <div style="font-size: 18px; font-weight: bold; color: #38bdf8; font-family: monospace;">SECOND INTERVIEW</div>
      <div style="font-size: 13px; color: #cbd5e1; margin-top: 4px;">This is not a rejection. We simply need some additional information before reaching a final verdict.</div>
    </div>

    <div class="details-card">
      <div style="font-size: 13px; font-family: monospace; color: #38bdf8; margin-bottom: 12px; font-weight: bold;">🎙️ SECOND INTERVIEW DETAILS</div>
      <div class="detail-row"><span class="detail-label">Date:</span><span class="detail-val">${interviewDate}</span></div>
      <div class="detail-row"><span class="detail-label">Time:</span><span class="detail-val">${interviewTime}</span></div>
      <div class="detail-row"><span class="detail-label">Time Zone:</span><span class="detail-val">${interviewTimezone}</span></div>
      <div class="detail-row"><span class="detail-label">Location:</span><span class="detail-val">Worlds Apart Discord</span></div>
    </div>

    <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">Please join the Discord server at the scheduled time with a working microphone.</p>

    <a href="${discordInvite}" class="button">JOIN DISCORD FOR INTERVIEW →</a>

    <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.08); font-size: 12px; color: #64748b; font-family: monospace;">
      — Worlds Apart Staff • Application ID: ${applicationId}
    </div>
  </div>
</body>
</html>`;
      break;
    }
  }

  const dispatchRecord: EmailDispatchRecord = {
    type,
    sentAt: new Date().toISOString(),
    subject,
    recipient: to,
    success: false,
  };

  try {
    const transporter = getTransporter();
    if (transporter) {
      await transporter.sendMail({
        from: fromEmail,
        to,
        subject,
        text: plainText,
        html: htmlContent,
      });
      dispatchRecord.success = true;
      console.log(`[Email Dispatch] Successfully sent "${subject}" to ${to}`);
    } else {
      // Development mode log when SMTP is not configured
      console.log(`\n======================================================`);
      console.log(`[EMAIL DISPATCH - DEV SIMULATION]`);
      console.log(`To: ${to}`);
      console.log(`Subject: ${subject}`);
      console.log(`Type: ${type}`);
      console.log(`\nContent:\n${plainText}`);
      console.log(`======================================================\n`);
      dispatchRecord.success = true;
    }
  } catch (err: any) {
    console.error(`[Email Dispatch Error] Failed to send email to ${to}:`, err);
    dispatchRecord.success = false;
    dispatchRecord.error = err.message || 'Unknown email transmission error';
  }

  return dispatchRecord;
}
