import fs from 'fs';
import path from 'path';
import { ApplicationRecord, ApplicationStatus, EmailDispatchRecord } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'applications.json');

// Ensure data directory exists
function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

// Generate unique ID in format: WA-XXXXXX
export function generateApplicationId(): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let result = 'WA-';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Read all applications from storage
export function getAllApplications(): ApplicationRecord[] {
  try {
    ensureDb();
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Error reading applications DB:', error);
    return [];
  }
}

// Get application by ID
export function getApplicationById(id: string): ApplicationRecord | null {
  const all = getAllApplications();
  return all.find((app) => app.id.toUpperCase() === id.toUpperCase()) || null;
}

// Save all applications to storage atomically
function saveApplications(apps: ApplicationRecord[]): void {
  ensureDb();
  const tempFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tempFile, JSON.stringify(apps, null, 2), 'utf-8');
  fs.renameSync(tempFile, DB_FILE);
}

// Create and store a new citizenship application
export function createApplication(
  data: Omit<ApplicationRecord, 'id' | 'createdAt' | 'updatedAt' | 'status' | 'emailHistory'>
): ApplicationRecord {
  const apps = getAllApplications();

  let newId = generateApplicationId();
  while (apps.some((a) => a.id === newId)) {
    newId = generateApplicationId();
  }

  const now = new Date().toISOString();
  const newRecord: ApplicationRecord = {
    ...data,
    id: newId,
    status: 'Pending',
    createdAt: now,
    updatedAt: now,
    emailHistory: [],
  };

  apps.unshift(newRecord);
  saveApplications(apps);
  return newRecord;
}

// Update application status & decision details
export function updateApplicationStatus(
  id: string,
  update: {
    status?: ApplicationStatus;
    notes?: string;
    interviewDate?: string;
    interviewTime?: string;
    interviewTimezone?: string;
    interviewer?: string;
    assignedCivilization?: string;
    emailRecord?: EmailDispatchRecord;
  }
): ApplicationRecord | null {
  const apps = getAllApplications();
  const index = apps.findIndex((a) => a.id.toUpperCase() === id.toUpperCase());
  if (index === -1) return null;

  if (update.status) apps[index].status = update.status;
  if (update.notes !== undefined) apps[index].notes = update.notes;
  if (update.interviewDate !== undefined) apps[index].interviewDate = update.interviewDate;
  if (update.interviewTime !== undefined) apps[index].interviewTime = update.interviewTime;
  if (update.interviewTimezone !== undefined) apps[index].interviewTimezone = update.interviewTimezone;
  if (update.interviewer !== undefined) apps[index].interviewer = update.interviewer;
  if (update.assignedCivilization !== undefined) apps[index].assignedCivilization = update.assignedCivilization;

  if (update.emailRecord) {
    if (!apps[index].emailHistory) apps[index].emailHistory = [];
    apps[index].emailHistory!.push(update.emailRecord);
  }

  apps[index].updatedAt = new Date().toISOString();
  saveApplications(apps);
  return apps[index];
}

// Retrieve summary stats for dashboard
export function getApplicationStats() {
  const all = getAllApplications();
  return {
    total: all.length,
    pending: all.filter((a) => a.status === 'Pending').length,
    underReview: all.filter((a) => a.status === 'Under Review').length,
    interview: all.filter((a) => a.status === 'Interview' || a.status === 'Second Interview').length,
    accepted: all.filter((a) => a.status === 'Accepted').length,
    denied: all.filter((a) => a.status === 'Denied').length,
  };
}
