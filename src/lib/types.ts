export type ApplicationStatus =
  | 'Pending'
  | 'Under Review'
  | 'Interview'
  | 'Accepted'
  | 'Denied'
  | 'Second Interview';

export interface ApplicationQuestion {
  id: number;
  key: string;
  category:
    | 'BASIC INFORMATION'
    | 'ABOUT YOU'
    | 'WORLDS APART'
    | 'ROLEPLAY & SITUATIONS'
    | 'SERVER REQUIREMENTS'
    | 'FINAL QUESTION'
    | 'COMMUNICATION';
  title: string;
  subtitle?: string;
  hint?: string;
  type: 'text' | 'textarea' | 'number' | 'select' | 'yes_no' | 'email';
  placeholder?: string;
  options?: string[];
  required: boolean;
  visualTheme:
    | 'portal'
    | 'identity'
    | 'clock'
    | 'globe'
    | 'sword'
    | 'shield'
    | 'flame'
    | 'scroll'
    | 'microphone'
    | 'crown'
    | 'war'
    | 'diplomacy'
    | 'star';
}

export interface ApplicationAnswers {
  [key: string]: string | number | boolean;
}

export interface EmailDispatchRecord {
  type: 'RECEIVED' | 'INTERVIEW' | 'ACCEPTED' | 'DENIED' | 'SECOND_INTERVIEW';
  sentAt: string;
  subject: string;
  recipient: string;
  success: boolean;
  error?: string;
}

export interface ApplicationRecord {
  id: string; // e.g. WA-847291
  createdAt: string;
  updatedAt: string;
  status: ApplicationStatus;
  notes?: string;

  // Core fields
  minecraftUsername: string;
  discordUsername: string;
  email: string;
  age: number;
  countryTimeZone: string;
  hoursPerWeek: number;

  // Interview & Decision details
  interviewDate?: string;
  interviewTime?: string;
  interviewTimezone?: string;
  interviewer?: string;
  assignedCivilization?: string;

  // Email notifications tracking
  emailHistory?: EmailDispatchRecord[];

  // All answers mapped
  answers: {
    q1_minecraft_username: string;
    q2_discord_username: string;
    q3_email: string;
    q4_age: number;
    q5_country_timezone: string;
    q6_hours_per_week: number;
    q7_about_yourself: string;
    q8_playing_minecraft_time: string;
    q9_smp_civ_history: string;
    q10_strongest_skills: string;
    q11_why_worlds_apart: string;
    q12_civilization_contribution: string;
    q13_favored_civilization_type: string;
    q14_focus_preference: string;
    q15_applicant_differentiator: string;
    q16_war_declared_response: string;
    q17_disagree_with_leader: string;
    q18_lost_war_lost_territory: string;
    q19_betrayal_response: string;
    q20_enemy_intel_usage: string;
    q21_working_mic: 'YES' | 'NO';
    q22_proximity_voice: 'YES' | 'NO';
    q23_follow_rules: 'YES' | 'NO';
    q24_interview_understanding: 'YES' | 'NO';
    q25_why_accept_you: string;
    [key: string]: any;
  };
}

export interface SubmitApplicationResponse {
  success: boolean;
  applicationId?: string;
  message: string;
  discordNotified?: boolean;
  emailNotified?: boolean;
}
