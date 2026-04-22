import { useState, useEffect } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

interface Case {
  id: string;
  title: string;
  description: string;
  status: string;
  lawyer_id: string;
  judge_id: string;
  created_at: string;
}

export default function Cases() {
  const [cases, setCases] = useState<Case[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newCase, setNewCase] = useState({ title: '', description: '', status: 'Active' });
  const [loading, setLoading] = useState(true);

  const fetchCases = async () => {
    try {
      const res = await api.get("/cases/");
      setCases(res.data);
    } catch {
      toast.error("Failed to load cases.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCases();
  }, []);

  const handleCreateCase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCase.title) {
      toast.error("Title is required!");
      return;
    }
    try {
      await api.post("/cases/", newCase);
      toast.success("Case created successfully!");
      setIsAdding(false);
      setNewCase({ title: '', description: '', status: 'Active' });
      fetchCases();
    } catch {
      toast.error("Failed to create case.");
    }
  };

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-headline font-extrabold tracking-tight text-primary-container">Case Management</h2>
          <p className="text-on-surface-variant font-body mt-1">Reviewing active matters within the digital atelier.</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setIsAdding(!isAdding)} className="flex items-center gap-2 bg-primary-container text-white px-5 py-2.5 rounded-lg font-headline font-bold text-sm shadow-md cursor-pointer hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-sm" data-icon={isAdding ? 'close' : 'add'}>{isAdding ? 'close' : 'add'}</span> {isAdding ? 'Cancel' : 'New Case'}
          </button>
        </div>
      </div>
      
      {isAdding && (
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-blue-900/5 mt-6 mb-6 animation-fade-in">
          <h3 className="font-bold text-primary mb-4">Create New Matter</h3>
          <form className="space-y-4" onSubmit={handleCreateCase}>
            <div>
              <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-1">Matter Title</label>
              <input value={newCase.title} onChange={e => setNewCase({...newCase, title: e.target.value})} className="w-full px-4 py-2 bg-surface-container-highest border-none rounded-lg text-sm" placeholder="e.g. Smith vs. Grayson Logistics" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-1">Description</label>
              <textarea value={newCase.description} onChange={e => setNewCase({...newCase, description: e.target.value})} className="w-full px-4 py-2 bg-surface-container-highest border-none rounded-lg text-sm resize-none" rows={3}></textarea>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-1">Initial Status</label>
              <select value={newCase.status} onChange={e => setNewCase({...newCase, status: e.target.value})} className="w-full px-4 py-2 bg-surface-container-highest border-none rounded-lg text-sm cursor-pointer">
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Ongoing">Ongoing</option>
              </select>
            </div>
            <button type="submit" className="bg-tertiary text-white px-6 py-2 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity cursor-pointer">Save Matter</button>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center p-12"><span className="material-symbols-outlined animate-spin text-4xl text-primary">sync</span></div>
      ) : (
        <div className="bg-surface-container-lowest rounded-[24px] shadow-[0px_12px_40px_rgba(0,33,71,0.08)] overflow-hidden mt-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left min-w-max">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="px-6 py-5 font-headline text-[11px] font-bold tracking-[0.05em] text-outline uppercase">Case ID</th>
                  <th className="px-6 py-5 font-headline text-[11px] font-bold tracking-[0.05em] text-outline uppercase">Case Title</th>
                  <th className="px-6 py-5 font-headline text-[11px] font-bold tracking-[0.05em] text-outline uppercase">Description</th>
                  <th className="px-6 py-5 font-headline text-[11px] font-bold tracking-[0.05em] text-outline uppercase">Status</th>
                  <th className="px-6 py-5 font-headline text-[11px] font-bold tracking-[0.05em] text-outline uppercase">Created</th>
                  <th className="px-6 py-5 font-headline text-[11px] font-bold tracking-[0.05em] text-outline uppercase text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low">
                {cases.length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-8 text-outline">No cases found. Create a new matter to begin.</td></tr>
                ) : (
                  cases.map(c => (
                    <tr key={c.id} className="hover:bg-surface-container-low/50 transition-colors cursor-pointer group">
                      <td className="px-6 py-4 font-headline font-bold text-primary-container group-hover:text-blue-600 transition-colors">#{c.id.substring(0,8).toUpperCase()}</td>
                      <td className="px-6 py-4 font-semibold text-sm">{c.title}</td>
                      <td className="px-6 py-4 text-sm font-medium text-on-surface-variant truncate max-w-xs">{c.description || 'No description provided'}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${c.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-surface-container-low text-primary-container'}`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">{new Date(c.created_at).toLocaleDateString()}</td>
                      <td className="px-6 py-4 text-center">
                        <button className="p-2 hover:bg-surface-container-highest rounded-full transition-colors text-outline cursor-pointer">
                          <span className="material-symbols-outlined" data-icon="more_vert">more_vert</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
