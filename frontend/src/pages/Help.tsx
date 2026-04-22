import { useState } from "react";
import toast from "react-hot-toast";

export default function Help() {
  const [ticketData, setTicketData] = useState({ subject: '', category: '', description: '', priority: 'Normal' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketData.subject || !ticketData.description) {
      toast.error("Please provide both a subject and a description.");
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      toast.success("Support ticket successfully submitted! A technician will reach out shortly.");
      setTicketData({ subject: '', category: '', description: '', priority: 'Normal' });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col gap-2 mb-8">
        <h2 className="text-4xl font-extrabold text-primary tracking-tight">Help Center</h2>
        <p className="text-on-surface-variant font-medium">Submit an IT support ticket or browse system documentation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-blue-900/5">
          <h3 className="font-bold text-xl text-primary mb-6">Open a Support Ticket</h3>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-1.5">Subject</label>
              <input 
                value={ticketData.subject} 
                onChange={e => setTicketData({...ticketData, subject: e.target.value})} 
                className="w-full px-4 py-2.5 bg-surface-container-highest border-none rounded-xl text-sm transition-colors focus:ring-2 focus:ring-tertiary outline-none" 
                placeholder="Brief description of the issue" 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-1.5">Category</label>
                <select 
                  value={ticketData.category}
                  onChange={e => setTicketData({...ticketData, category: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-highest border-none rounded-xl text-sm outline-none"
                >
                  <option value="">Select Category</option>
                  <option value="access">Login / Access Issue</option>
                  <option value="bug">System Bug / Error</option>
                  <option value="feature">Feature Request</option>
                  <option value="billing">Billing / Account</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-1.5">Priority Level</label>
                <select 
                  value={ticketData.priority}
                  onChange={e => setTicketData({...ticketData, priority: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-highest border-none rounded-xl text-sm outline-none"
                >
                  <option value="Low">Low</option>
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-1.5">Description details</label>
              <textarea 
                value={ticketData.description} 
                onChange={e => setTicketData({...ticketData, description: e.target.value})} 
                className="w-full h-32 px-4 py-3 bg-surface-container-highest border-none rounded-xl text-sm resize-none outline-none focus:ring-2 focus:ring-tertiary" 
                placeholder="Provide steps to reproduce or details regarding your request..." 
              />
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="px-6 py-3 bg-tertiary text-white rounded-xl font-bold tracking-wide text-sm shadow-md hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50 flex items-center gap-2"
            >
              {isSubmitting ? <span className="material-symbols-outlined animate-spin text-sm" data-icon="sync">sync</span> : <span className="material-symbols-outlined text-sm" data-icon="send">send</span>}
              {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-primary-container text-white p-6 rounded-2xl shadow-lg relative overflow-hidden group">
            <div className="absolute top-[-20px] right-[-20px] opacity-10 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined text-9xl" data-icon="support_agent">support_agent</span>
            </div>
            <div className="relative z-10">
              <h4 className="font-bold text-lg mb-2">Live IT Support</h4>
              <p className="text-sm text-primary-fixed mb-6 font-medium">Need immediate assistance with a critical outage?</p>
              <a href="tel:18005550199" className="inline-flex items-center gap-2 bg-white text-primary-container px-4 py-2 rounded-lg text-sm font-black hover:bg-slate-50 transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm" data-icon="call">call</span>
                1-800-555-0199
              </a>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-blue-900/5">
            <h4 className="font-bold text-primary mb-4">Quick Links</h4>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-surface-container hover:text-primary text-outline transition-colors text-sm font-semibold cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm" data-icon="menu_book">menu_book</span>
                  User Manual
                </div>
                <span className="material-symbols-outlined text-xs" data-icon="open_in_new">open_in_new</span>
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-surface-container hover:text-primary text-outline transition-colors text-sm font-semibold cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm" data-icon="security">security</span>
                  Security Policies
                </div>
                <span className="material-symbols-outlined text-xs" data-icon="open_in_new">open_in_new</span>
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-surface-container hover:text-primary text-outline transition-colors text-sm font-semibold cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm" data-icon="quiz">quiz</span>
                  FAQ Archive
                </div>
                <span className="material-symbols-outlined text-xs" data-icon="open_in_new">open_in_new</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
