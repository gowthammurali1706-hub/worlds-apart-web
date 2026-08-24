'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Shield,
  Search,
  CheckCircle2,
  Lock,
  ArrowLeft,
  ChevronRight,
  RefreshCw,
  Save,
  XCircle,
  Mail,
  Calendar,
  Clock,
  Send,
  UserCheck,
} from 'lucide-react';
import { ApplicationRecord, ApplicationStatus } from '@/lib/types';
import { APPLICATION_QUESTIONS } from '@/components/application/questionsData';

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passcode, setPasscode] = useState<string>('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [token, setToken] = useState<string>('');

  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedApp, setSelectedApp] = useState<ApplicationRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Form edit fields
  const [editStatus, setEditStatus] = useState<ApplicationStatus>('Pending');
  const [editNotes, setEditNotes] = useState<string>('');
  const [editDate, setEditDate] = useState<string>('');
  const [editTime, setEditTime] = useState<string>('');
  const [editTimezone, setEditTimezone] = useState<string>('');
  const [editInterviewer, setEditInterviewer] = useState<string>('');
  const [editCivilization, setEditCivilization] = useState<string>('');
  const [sendEmail, setSendEmail] = useState<boolean>(true);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [updateFeedback, setUpdateFeedback] = useState<string | null>(null);

  useEffect(() => {
    const savedToken = sessionStorage.getItem('wa_admin_token');
    if (savedToken) {
      setToken(savedToken);
      setIsAuthenticated(true);
      fetchApplications(savedToken);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setAuthError(data.message || 'Invalid passcode.');
        setLoading(false);
        return;
      }

      setToken(data.token);
      setIsAuthenticated(true);
      sessionStorage.setItem('wa_admin_token', data.token);
      fetchApplications(data.token);
    } catch (err) {
      setAuthError('Authentication error. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async (authToken: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/applications', {
        headers: { 'x-admin-token': authToken },
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.applications)) {
        setApplications(data.applications);
      }
    } catch (err) {
      console.error('Failed to fetch applications:', err);
    } finally {
      setLoading(false);
    }
  };

  const openAppDetails = (app: ApplicationRecord) => {
    setSelectedApp(app);
    setEditStatus(app.status);
    setEditNotes(app.notes || '');
    setEditDate(app.interviewDate || 'Friday, August 28, 2026');
    setEditTime(app.interviewTime || '7:00 PM');
    setEditTimezone(app.interviewTimezone || app.countryTimeZone || 'EST');
    setEditInterviewer(app.interviewer || 'High Council Admissions');
    setEditCivilization(app.assignedCivilization || 'To be selected on server');
    setUpdateFeedback(null);
  };

  const handleUpdateStatus = async () => {
    if (!selectedApp) return;
    setIsUpdating(true);
    setUpdateFeedback(null);

    try {
      const res = await fetch(`/api/applications/${selectedApp.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': token,
        },
        body: JSON.stringify({
          status: editStatus,
          notes: editNotes,
          interviewDate: editDate,
          interviewTime: editTime,
          interviewTimezone: editTimezone,
          interviewer: editInterviewer,
          assignedCivilization: editCivilization,
          sendEmailNotification: sendEmail,
        }),
      });

      const data = await res.json();
      if (data.success && data.application) {
        setApplications((prev) =>
          prev.map((a) => (a.id === selectedApp.id ? data.application : a))
        );
        setSelectedApp(data.application);
        setUpdateFeedback(
          data.emailDispatched
            ? `✓ Dossier updated & Official Notification Email dispatched to ${data.application.email}`
            : `✓ Dossier updated successfully.`
        );
      }
    } catch (err) {
      console.error('Failed to update application status:', err);
      setUpdateFeedback('Failed to update application.');
    } finally {
      setIsUpdating(false);
    }
  };

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'Accepted':
        return 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.3)]';
      case 'Denied':
        return 'bg-red-950/80 text-red-300 border-red-500/40';
      case 'Interview':
      case 'Second Interview':
        return 'bg-sky-950/80 text-sky-300 border-sky-500/40 shadow-[0_0_12px_rgba(56,189,248,0.3)]';
      case 'Under Review':
        return 'bg-blue-950/80 text-blue-300 border-blue-500/40';
      case 'Pending':
      default:
        return 'bg-amber-950/80 text-amber-300 border-amber-500/40';
    }
  };

  const filteredApps = applications.filter((app) => {
    const matchesSearch =
      app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.minecraftUsername.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.discordUsername.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (app.email && app.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
      app.countryTimeZone.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'ALL' || app.status.toUpperCase() === statusFilter.toUpperCase();

    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: applications.length,
    pending: applications.filter((a) => a.status === 'Pending').length,
    underReview: applications.filter((a) => a.status === 'Under Review').length,
    interview: applications.filter((a) => a.status === 'Interview' || a.status === 'Second Interview').length,
    accepted: applications.filter((a) => a.status === 'Accepted').length,
    denied: applications.filter((a) => a.status === 'Denied').length,
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#03050a] flex items-center justify-center p-6 text-slate-100">
        <div className="max-w-md w-full p-8 rounded-3xl bg-[#070b16] border border-cyan-500/30 shadow-[0_0_50px_rgba(2,132,199,0.3)] space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-cyan-950/80 border border-cyan-500/50 flex items-center justify-center">
              <Lock className="w-6 h-6 text-cyan-400" />
            </div>
            <h1 className="font-headline text-3xl font-bold text-white glow-text-cyan">
              STAFF COMMAND PORTAL
            </h1>
            <p className="text-xs font-mono text-cyan-300/70">
              WORLDS APART CITIZENSHIP BOARD
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1.5 uppercase">
                Access Passcode
              </label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter staff security key..."
                className="w-full px-4 py-3 rounded-xl bg-[#0b1022] border border-cyan-500/30 text-white placeholder-slate-600 font-mono text-sm focus:border-cyan-400 outline-none"
              />
              <span className="text-[10px] font-mono text-slate-500 mt-1 block">
                Security Key: <code className="text-cyan-400">WAadmin@2026</code>
              </span>
            </div>

            {authError && (
              <p className="text-xs font-mono text-red-400 bg-red-950/40 p-2.5 rounded-lg border border-red-500/30">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 text-slate-950 font-mono text-xs uppercase tracking-widest font-extrabold shadow-[0_0_20px_rgba(56,189,248,0.5)] transition-all"
            >
              {loading ? 'AUTHENTICATING...' : 'AUTHENTICATE ACCESS'}
            </button>
          </form>

          <div className="pt-2 text-center">
            <Link
              href="/"
              className="text-xs font-mono text-slate-500 hover:text-cyan-300 flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Experience</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#03050a] text-slate-100 p-6 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-cyan-500/20 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <Shield className="w-6 h-6 text-cyan-400" />
              <h1 className="font-headline text-3xl sm:text-4xl text-white glow-text-cyan">
                CITIZENSHIP BOARD // STAFF COMMAND
              </h1>
            </div>
            <p className="text-xs font-mono text-slate-400">
              Manage incoming dossiers, coordinate Discord voice interviews, and issue automated email verdicts.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchApplications(token)}
              disabled={loading}
              className="p-2.5 rounded-xl border border-cyan-500/30 bg-cyan-950/30 hover:bg-cyan-900/50 text-cyan-300 text-xs font-mono flex items-center gap-1.5 transition-all"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>REFRESH</span>
            </button>

            <Link
              href="/"
              className="px-4 py-2.5 rounded-xl border border-white/10 hover:border-cyan-500/40 text-slate-400 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>VIEW MAIN SITE</span>
            </Link>
          </div>
        </div>

        {/* Statistical Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          <div className="p-4 rounded-2xl bg-[#070b16] border border-cyan-500/20">
            <span className="text-[10px] font-mono uppercase text-slate-400 block">Total Dossiers</span>
            <span className="text-2xl font-mono font-bold text-white">{stats.total}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#070b16] border border-amber-500/30">
            <span className="text-[10px] font-mono uppercase text-amber-400 block">Pending</span>
            <span className="text-2xl font-mono font-bold text-amber-300">{stats.pending}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#070b16] border border-blue-500/30">
            <span className="text-[10px] font-mono uppercase text-blue-400 block">Under Review</span>
            <span className="text-2xl font-mono font-bold text-blue-300">{stats.underReview}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#070b16] border border-sky-500/30">
            <span className="text-[10px] font-mono uppercase text-sky-400 block">Interview</span>
            <span className="text-2xl font-mono font-bold text-sky-300">{stats.interview}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#070b16] border border-emerald-500/30">
            <span className="text-[10px] font-mono uppercase text-emerald-400 block">Accepted</span>
            <span className="text-2xl font-mono font-bold text-emerald-300">{stats.accepted}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#070b16] border border-red-500/30">
            <span className="text-[10px] font-mono uppercase text-red-400 block">Denied</span>
            <span className="text-2xl font-mono font-bold text-red-300">{stats.denied}</span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#070b16] border border-cyan-500/20">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Minecraft user, Discord, Email, ID..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0b1022] border border-cyan-500/30 text-white placeholder-slate-500 text-xs font-mono focus:border-cyan-400 outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {['ALL', 'PENDING', 'UNDER REVIEW', 'INTERVIEW', 'ACCEPTED', 'DENIED'].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all whitespace-nowrap ${
                  statusFilter === s
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_10px_#38bdf8]'
                    : 'bg-[#0b1022] text-slate-400 hover:text-white border border-cyan-500/20'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Applications Table */}
        <div className="rounded-2xl bg-[#070b16] border border-cyan-500/20 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-[#0b1022] text-slate-400 uppercase text-[10px] tracking-wider border-b border-cyan-500/20">
                <tr>
                  <th className="py-3.5 px-4">Dossier ID</th>
                  <th className="py-3.5 px-4">Applicant</th>
                  <th className="py-3.5 px-4">Discord</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Age / Location</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cyan-500/10">
                {filteredApps.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-500">
                      {loading ? 'Loading dossiers from database...' : 'No citizenship applications found.'}
                    </td>
                  </tr>
                ) : (
                  filteredApps.map((app) => (
                    <tr
                      key={app.id}
                      onClick={() => openAppDetails(app)}
                      className="hover:bg-cyan-950/20 cursor-pointer transition-colors"
                    >
                      <td className="py-3.5 px-4 font-bold text-cyan-300">{app.id}</td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={`https://mc-heads.net/avatar/${encodeURIComponent(app.minecraftUsername)}/24.png`}
                            alt={app.minecraftUsername}
                            className="w-6 h-6 rounded bg-black/40 border border-cyan-500/30"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                          <span className="font-semibold text-white">{app.minecraftUsername}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">{app.discordUsername}</td>
                      <td className="py-3.5 px-4 text-slate-400">{app.email || 'N/A'}</td>
                      <td className="py-3.5 px-4 text-slate-400">
                        {app.age} yrs • {app.countryTimeZone}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusBadge(
                            app.status
                          )}`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-semibold">
                          <span>INSPECT</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Inspector & Status Decision Form */}
        {selectedApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
            <div className="max-w-4xl w-full max-h-[92vh] bg-[#070b16] border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_80px_rgba(2,132,199,0.4)] flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={`https://mc-heads.net/avatar/${encodeURIComponent(selectedApp.minecraftUsername)}/40.png`}
                    alt={selectedApp.minecraftUsername}
                    className="w-10 h-10 rounded-lg bg-black/40 border border-cyan-400"
                  />
                  <div>
                    <h2 className="font-headline text-2xl font-bold text-white flex items-center gap-2">
                      <span>{selectedApp.minecraftUsername}</span>
                      <span className="font-mono text-xs font-normal text-cyan-400">({selectedApp.id})</span>
                    </h2>
                    <p className="text-xs font-mono text-slate-400">
                      Discord: <span className="text-slate-200">{selectedApp.discordUsername}</span> • Email:{' '}
                      <span className="text-cyan-300">{selectedApp.email}</span> • Submitted:{' '}
                      {new Date(selectedApp.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedApp(null)}
                  className="p-2 rounded-xl border border-cyan-500/30 text-slate-400 hover:text-white"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              <div className="my-6 overflow-y-auto space-y-6 pr-2 max-h-[58vh]">
                {/* Status Decision & Email Trigger Form */}
                <div className="p-5 rounded-2xl bg-[#0b1022] border border-cyan-500/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-bold block">
                      STAFF CITIZENSHIP DECISION & NOTIFICATION
                    </span>
                    <label className="flex items-center gap-2 text-xs font-mono text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sendEmail}
                        onChange={(e) => setSendEmail(e.target.checked)}
                        className="rounded border-cyan-500 text-cyan-500 focus:ring-0"
                      />
                      <span>Auto-send official email notification</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-mono text-slate-400 block mb-1">
                        DECISION STATUS
                      </label>
                      <select
                        value={editStatus}
                        onChange={(e) => setEditStatus(e.target.value as ApplicationStatus)}
                        className="w-full px-3 py-2 rounded-xl bg-[#0f172a] border border-cyan-500/30 text-white font-mono text-xs focus:border-cyan-400 outline-none"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Interview">Interview Appointment (Email #2)</option>
                        <option value="Second Interview">Second Interview (Email #3C)</option>
                        <option value="Accepted">Accepted (Email #3A)</option>
                        <option value="Denied">Not Accepted / Denied (Email #3B)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[11px] font-mono text-slate-400 block mb-1">
                        INTERNAL STAFF NOTES
                      </label>
                      <input
                        type="text"
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        placeholder="Internal staff notes (not visible to player)..."
                        className="w-full px-3 py-2 rounded-xl bg-[#0f172a] border border-cyan-500/30 text-white font-mono text-xs focus:border-cyan-400 outline-none"
                      />
                    </div>
                  </div>

                  {/* Interview Details (Visible when Interview / Second Interview is selected) */}
                  {(editStatus === 'Interview' || editStatus === 'Second Interview') && (
                    <div className="p-4 rounded-xl bg-[#080e1e] border border-sky-500/30 space-y-3">
                      <span className="text-[11px] font-mono uppercase text-sky-400 font-bold block">
                        🎙️ INTERVIEW APPOINTMENT SETTINGS (Will be included in Email)
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div>
                          <label className="text-[10px] font-mono text-slate-400 block mb-1">Date</label>
                          <input
                            type="text"
                            value={editDate}
                            onChange={(e) => setEditDate(e.target.value)}
                            placeholder="e.g. Friday, Aug 28"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-[#0f172a] border border-cyan-500/30 text-white text-xs font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-slate-400 block mb-1">Time</label>
                          <input
                            type="text"
                            value={editTime}
                            onChange={(e) => setEditTime(e.target.value)}
                            placeholder="e.g. 7:00 PM"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-[#0f172a] border border-cyan-500/30 text-white text-xs font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-slate-400 block mb-1">Timezone</label>
                          <input
                            type="text"
                            value={editTimezone}
                            onChange={(e) => setEditTimezone(e.target.value)}
                            placeholder="e.g. EST / CET"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-[#0f172a] border border-cyan-500/30 text-white text-xs font-mono"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-slate-400 block mb-1">Interviewer</label>
                          <input
                            type="text"
                            value={editInterviewer}
                            onChange={(e) => setEditInterviewer(e.target.value)}
                            placeholder="e.g. Council Staff"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-[#0f172a] border border-cyan-500/30 text-white text-xs font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Accepted Civilization Assignment */}
                  {editStatus === 'Accepted' && (
                    <div className="p-4 rounded-xl bg-[#061812] border border-emerald-500/30 space-y-2">
                      <span className="text-[11px] font-mono uppercase text-emerald-400 font-bold block">
                        🏛️ CITIZENSHIP CIVILIZATION ASSIGNMENT
                      </span>
                      <input
                        type="text"
                        value={editCivilization}
                        onChange={(e) => setEditCivilization(e.target.value)}
                        placeholder="e.g. Kingdom of Solaria or To be selected upon arrival"
                        className="w-full px-3 py-2 rounded-lg bg-[#0f172a] border border-emerald-500/40 text-white text-xs font-mono"
                      />
                    </div>
                  )}

                  {updateFeedback && (
                    <div className="p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-300">
                      {updateFeedback}
                    </div>
                  )}

                  <div className="flex justify-end">
                    <button
                      onClick={handleUpdateStatus}
                      disabled={isUpdating}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 text-slate-950 text-xs font-mono font-bold flex items-center gap-1.5 shadow-[0_0_15px_#38bdf8]"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{isUpdating ? 'PROCESSING...' : 'UPDATE STATUS & TRANSMIT EMAIL'}</span>
                    </button>
                  </div>
                </div>

                {/* Email Dispatch History Log */}
                {selectedApp.emailHistory && selectedApp.emailHistory.length > 0 && (
                  <div className="p-4 rounded-2xl bg-[#090e1c] border border-cyan-500/20 space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-300 font-bold block">
                      EMAIL DISPATCH LOGS
                    </span>
                    <div className="space-y-1.5">
                      {selectedApp.emailHistory.map((h, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between p-2 rounded-lg bg-[#04060d] text-xs font-mono"
                        >
                          <div className="flex items-center gap-2">
                            <Mail className="w-3.5 h-3.5 text-cyan-400" />
                            <span className="text-white font-semibold">{h.subject}</span>
                            <span className="text-slate-500">to {h.recipient}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-emerald-400">✓ Sent</span>
                            <span className="text-slate-500">{new Date(h.sentAt).toLocaleTimeString()}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Full Question Responses */}
                <div className="space-y-4">
                  {APPLICATION_QUESTIONS.map((q) => {
                    const ans = (selectedApp.answers as any)[q.key];
                    return (
                      <div
                        key={q.id}
                        className="p-4 rounded-xl bg-[#090e1c] border border-cyan-500/20 space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono text-cyan-400">
                          <span>
                            Q{q.id.toString().padStart(2, '0')} // {q.title}
                          </span>
                          <span className="text-slate-500">{q.category}</span>
                        </div>
                        <p className="text-white text-sm font-light leading-relaxed bg-[#04060d] p-3 rounded-lg border border-cyan-500/10 select-text whitespace-pre-wrap">
                          {ans !== undefined && ans !== null && ans !== '' ? String(ans) : '— No answer provided —'}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-cyan-500/20 pt-4 flex justify-end">
                <button
                  onClick={() => setSelectedApp(null)}
                  className="px-6 py-2.5 rounded-xl bg-[#0b1022] hover:bg-cyan-950/40 text-slate-300 text-xs font-mono border border-cyan-500/30"
                >
                  CLOSE INSPECTOR
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
