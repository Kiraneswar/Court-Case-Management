import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";

interface Case {
  id: string;
  title: string;
}

interface Hearing {
  id: string;
  case_id: string;
  date: string;
  courtroom: string;
  status: string;
  case?: {
    title: string;
  };
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [isHearingModalOpen, setIsHearingModalOpen] = useState(false);
  const [hearingDate, setHearingDate] = useState("");
  const [courtRoom, setCourtRoom] = useState("");
  const [selectedCase, setSelectedCase] = useState("");
  const [cases, setCases] = useState<Case[]>([]);
  const [hearings, setHearings] = useState<Hearing[]>([]);

  const fetchData = async () => {
    try {
      const [casesRes, hearingsRes] = await Promise.all([
        api.get("/cases/"),
        api.get("/hearings/")
      ]);
      setCases(casesRes.data);
      setHearings(hearingsRes.data);
    } catch (err) {
      console.error("Failed to fetch dashboard data", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleScheduleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hearingDate || !courtRoom || !selectedCase) {
      toast.error('Please complete all form fields, including case selection.');
      return;
    }

    const newHearing = {
      case_id: selectedCase,
      date: hearingDate,
      courtroom: courtRoom,
      status: "Scheduled"
    };

    toast.promise(
      api.post("/hearings/", newHearing).then(() => fetchData()),
      {
        loading: 'Scheduling hearing...',
        success: 'Hearing successfully scheduled and bound to calendar.',
        error: 'Conflict in scheduling.'
      }
    );

    setIsHearingModalOpen(false);
    setSelectedCase("");
    setHearingDate("");
    setCourtRoom("");
  };

  return (
    <>
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-4xl font-extrabold text-primary-container tracking-tighter">Practice Intelligence</h2>
          <p className="text-on-primary-container font-medium mt-1">Status report from Jan 1st — 12 active matters pending.</p>
        </div>
        <div className="flex gap-3 relative">

          {isHearingModalOpen && (
            <div className="fixed inset-0 z-50 bg-blue-900/40 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-surface-container-lowest w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden border border-blue-900/10">
                <div className="p-6 bg-surface-container-low border-b border-blue-900/5">
                  <h3 className="font-bold text-primary text-lg">Schedule Hearing</h3>
                  <p className="text-xs text-outline mt-1 font-medium">Reserve court resources and notify parties.</p>
                </div>
                <form className="p-6 space-y-5" onSubmit={handleScheduleSubmit}>
                  <div>
                    <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-1.5">Select Case</label>
                    <select value={selectedCase} onChange={e => setSelectedCase(e.target.value)} className="w-full px-4 py-2 bg-surface-container-highest border-none rounded-lg text-sm text-on-surface">
                      <option value="">Choose a Case</option>
                      {cases.map(c => (
                        <option key={c.id} value={c.id}>{c.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-1.5">Hearing Date</label>
                    <input type="datetime-local" value={hearingDate} onChange={e => setHearingDate(e.target.value)} className="w-full px-4 py-2 bg-surface-container-highest border-none rounded-lg text-sm text-on-surface" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-outline uppercase tracking-widest mb-1.5">Court Room</label>
                    <select value={courtRoom} onChange={e => setCourtRoom(e.target.value)} className="w-full px-4 py-2 bg-surface-container-highest border-none rounded-lg text-sm text-on-surface">
                      <option value="">Select Room</option>
                      <option value="dept14b">Dept 14B - Family Law</option>
                      <option value="room302">Room 302 - Civil</option>
                      <option value="chambers">Judge's Chambers</option>
                    </select>
                  </div>
                  <div className="pt-2 flex gap-3">
                    <button type="button" onClick={() => setIsHearingModalOpen(false)} className="flex-1 px-4 py-2 rounded-lg bg-surface-container-high text-on-surface text-sm font-semibold hover:bg-surface-container-highest transition-colors cursor-pointer">Cancel</button>
                    <button type="submit" className="flex-1 px-4 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-md cursor-pointer">Confirm</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <button onClick={() => setIsHearingModalOpen(true)} className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-xl text-sm font-semibold text-blue-900 shadow-sm border border-blue-900/5 hover:bg-slate-50 transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm" data-icon="calendar_today">calendar_today</span>
            Schedule Hearing
          </button>
          <button onClick={() => navigate('/cases')} className="flex items-center gap-2 bg-primary-container px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-lg hover:opacity-90 transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm" data-icon="add_circle">add_circle</span>
            Create Case
          </button>
        </div>
      </div>

      {/* Bento Overview Grid */}
      <div className="grid grid-cols-12 gap-6 mb-8">
        {/* Total Cases */}
        <div className="col-span-12 md:col-span-3 bg-surface-container-lowest p-6 rounded-xl shadow-[0px_4px_20px_rgba(0,33,71,0.04)] flex flex-col justify-between group hover:translate-y-[-2px] transition-transform">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-primary-fixed rounded-lg">
              <span className="material-symbols-outlined text-primary" data-icon="folder_managed">folder_managed</span>
            </div>
            <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full uppercase">+4.2%</span>
          </div>
          <div>
            <p className="text-[11px] font-manrope font-semibold tracking-widest uppercase text-outline mb-1">Total Cases</p>
            <p className="text-4xl font-extrabold text-primary-container">142</p>
          </div>
        </div>
        {/* Active Cases */}
        <div className="col-span-12 md:col-span-3 bg-surface-container-lowest p-6 rounded-xl shadow-[0px_4px_20px_rgba(0,33,71,0.04)] flex flex-col justify-between group hover:translate-y-[-2px] transition-transform">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-secondary-container rounded-lg">
              <span className="material-symbols-outlined text-secondary" data-icon="gavel">gavel</span>
            </div>
            <span className="text-[10px] font-bold text-tertiary-container bg-tertiary-fixed/20 px-2 py-1 rounded-full uppercase">Priority</span>
          </div>
          <div>
            <p className="text-[11px] font-manrope font-semibold tracking-widest uppercase text-outline mb-1">Active Matters</p>
            <p className="text-4xl font-extrabold text-primary-container">34</p>
          </div>
        </div>
        {/* Intelligence Card */}
        <div className="col-span-12 md:col-span-6 bg-primary-container p-6 rounded-xl shadow-xl flex flex-col justify-between text-white relative overflow-hidden group">
          <div className="absolute top-[-20%] right-[-10%] opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-[200px]" data-icon="auto_awesome">auto_awesome</span>
          </div>
          <div className="z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-tertiary-fixed" data-icon="auto_awesome">auto_awesome</span>
              <span className="text-[10px] font-bold uppercase tracking-[2px] text-tertiary-fixed">Counsel AI Insights</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Drafting Efficiency Alert</h3>
            <p className="text-on-primary-container text-sm leading-relaxed max-w-sm">3 new case filings are missing mandatory disclosure documents. Reviewing these now can reduce processing time by 14%.</p>
          </div>
          <button className="w-fit z-10 mt-4 text-xs font-bold text-tertiary-fixed hover:underline flex items-center gap-1 cursor-pointer">
            View Recommendations <span className="material-symbols-outlined text-xs" data-icon="arrow_forward">arrow_forward</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Upcoming Hearings */}
        <div className="col-span-12 lg:col-span-8">
          <div className="bg-surface-container-low p-1 rounded-2xl">
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0px_12px_40px_rgba(0,33,71,0.08)]">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-extrabold text-primary-container tracking-tight">Court Calendar</h3>
                <button className="text-blue-900 font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:opacity-70 cursor-pointer">
                  Full Schedule <span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
                </button>
              </div>
              <div className="space-y-4">
                {/* Table Header */}
                <div className="grid grid-cols-4 px-4 py-2 bg-surface-container-low rounded-lg">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Matter Name</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Hearing Type</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Date &amp; Time</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Court Room</span>
                </div>
                
                {hearings.length === 0 ? (
                  <div className="p-10 text-center text-outline text-xs font-medium">No hearings scheduled yet.</div>
                ) : (
                  hearings.slice(0, 5).map((h) => (
                    <div key={h.id} className="grid grid-cols-4 px-4 py-4 items-center hover:bg-surface-container-low rounded-xl transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center">
                          <span className="material-symbols-outlined text-sm text-blue-900" data-icon="description">description</span>
                        </div>
                        <span className="text-sm font-bold text-primary truncate pr-2">{h.case?.title || 'Unknown Matter'}</span>
                      </div>
                      <span className="text-xs font-medium text-on-surface-variant bg-surface-container px-2 py-1 rounded w-fit capitalize">{h.status || 'Scheduled'}</span>
                      <div className="text-xs">
                        <p className="font-bold">{new Date(h.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                        <p className="text-outline">{new Date(h.date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                      <div className="flex items-center gap-1 text-xs font-semibold text-primary">
                        <span className="material-symbols-outlined text-sm text-tertiary" data-icon="location_on">location_on</span>
                        {h.courtroom}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity & Notifications */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-surface-container-low p-6 rounded-xl">
            <h3 className="text-sm font-manrope font-black uppercase tracking-widest text-primary-container mb-6">Recent Activity</h3>
            <div className="space-y-6">
              {/* Activity Item 1 */}
              <div className="flex gap-4">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center z-10 relative">
                    <span className="material-symbols-outlined text-sm text-blue-900" data-icon="upload_file">upload_file</span>
                  </div>
                  <div className="absolute top-8 left-4 w-[1px] h-full bg-blue-900/10"></div>
                </div>
                <div className="pb-2">
                  <p className="text-xs text-on-surface font-medium leading-snug"><span className="font-bold">A. Chen</span> uploaded a motion for <span className="font-bold">State vs. Miller</span></p>
                  <p className="text-[10px] text-outline mt-1 uppercase tracking-tighter">12 minutes ago</p>
                </div>
              </div>
              {/* Activity Item 2 */}
              <div className="flex gap-4">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-tertiary-fixed/30 flex items-center justify-center z-10 relative">
                    <span className="material-symbols-outlined text-sm text-tertiary" data-icon="update">update</span>
                  </div>
                  <div className="absolute top-8 left-4 w-[1px] h-full bg-blue-900/10"></div>
                </div>
                <div className="pb-2">
                  <p className="text-xs text-on-surface font-medium leading-snug">Case status updated to <span className="bg-tertiary-fixed text-on-tertiary-fixed px-1.5 py-0.5 rounded text-[10px] font-bold">DISCOVERY</span></p>
                  <p className="text-[10px] text-outline mt-1 uppercase tracking-tighter">2 hours ago</p>
                </div>
              </div>
              {/* Activity Item 3 */}
              <div className="flex gap-4">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center z-10 relative">
                    <span className="material-symbols-outlined text-sm text-blue-900" data-icon="person_add">person_add</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-on-surface font-medium leading-snug">New client <span className="font-bold">Nexus Corp</span> added to database</p>
                  <p className="text-[10px] text-outline mt-1 uppercase tracking-tighter">5 hours ago</p>
                </div>
              </div>
            </div>
          </div>

          {/* Client Summary Card */}
          <div className="bg-white rounded-xl shadow-sm border border-blue-900/5 overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-blue-900/5 flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">Newest Matters</span>
              <span className="text-[10px] font-bold text-tertiary bg-white px-2 py-1 rounded shadow-sm">This Week</span>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex -space-x-2">
                <img alt="Avatar" className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkP7zf1sH_Td3P9VhH9yHe4N9SQ-JooOe1DvKv0lrnh3Z_5y3_DMq3DGT4RRwPjK8JPa2YN9MDiRJy7cWwTTGn9_Mh9mmdPJkIOOleh0RnwmpgGD4ZQikTJqkTcFufKpbTC4w8wJ2mtsMpcGq-eZypcTlM5V0m6oQ6tfp0YXYLfnzGGDpOI2yhzMvHAxAbc8hTrv0dJycg022Usuv3jQywDA1qx0FZJViBBuKeoLS_Y814utmuRgGG12qyFDJnyspPUgnB9_sQzm0" />
                <img alt="Avatar" className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBvaGYW4RgKmYIQhuzZtO2wTQsOr7FNp1HulmKs0yswKakN9LhysVZLcnIabgmVe771UFQ5OmdosEhJqyeVson6CC9_gOgwR9xK76gLfHst-agbv8Onec5mQhYGg2fOMc2Q2AYxD9gyyC2tExw8Ks1CtxhsiaKw2OaVoPbh6kaM5rV6cpcXtn7tSm9yiutBz4X7FeqQm6xHUIQxnQnLKuitMTjDlVKMOT1hjmruUQe4UQUnwACf-DtpbOVaqtmjuuZZCMshi_K82E" />
                <img alt="Avatar" className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgG7X5K9sn-mv8okPAB5rZvXUHN3ArGTmq2CksJXFLWMlJ3eGBN_aFy6vWZXOMGGTdKh8WCqLZiCYDBRQQnq3OCZ63jzYYecFvJpLCtkcCLCgzAMJskEWSi4BJ30qLNJTT0Ckkbovvv0c5BK_rnmk_PvMyEtKkrI0Lq18btEaEQ3L0xa4auwMqHmRa8CUlM3_I8snsKxs5lOka503U6WY3UsotJhmbC7q2ESE75SF7OSXZH9UvuojwtjL_WMrTUEbrW25cgOnUBgQ" />
                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">+8</div>
              </div>
              <button className="p-2 bg-blue-50 text-blue-900 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm" data-icon="arrow_outward">arrow_outward</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
