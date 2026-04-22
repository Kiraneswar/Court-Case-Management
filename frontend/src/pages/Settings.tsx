import { useState, useEffect } from "react";
import api from "../services/api";
import { useStore } from "../store";
import toast from "react-hot-toast";

export default function Settings() {
  const { user, fetchUser } = useStore();
  const [name, setName] = useState("");
  const [theme, setTheme] = useState("system");
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setTheme(user.theme_preference || "system");
      setNotifications(user.email_notifications !== false);
    }
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put("/users/me", {
        name,
        theme_preference: theme,
        email_notifications: notifications
      });
      toast.success("Settings updated successfully!");
      fetchUser();
    } catch (err) {
      toast.error("Failed to update settings.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h2 className="text-3xl font-extrabold text-primary tracking-tight mb-2">Account Settings</h2>
        <p className="text-on-surface-variant font-medium">Manage your personal profile, notification preferences, and application theme.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-surface-container-lowest p-8 rounded-2xl border border-blue-900/5 shadow-sm">
          <h3 className="text-lg font-bold text-primary mb-6">Profile Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-2 ml-1">Full Name</label>
              <input 
                value={name} onChange={e => setName(e.target.value)}
                className="w-full px-4 py-3 bg-surface-container-highest border-none rounded-lg focus:ring-2 focus:ring-tertiary-container focus:bg-surface-container-lowest transition-all duration-200 text-on-surface outline-none" 
              />
            </div>
            
            <div>
              <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-2 ml-1">Email Address</label>
              <input 
                disabled value={user?.email || ""}
                className="w-full px-4 py-3 bg-surface-container opacity-60 border-none rounded-lg text-on-surface cursor-not-allowed" 
              />
              <p className="text-[10px] text-outline mt-1 ml-1">Email cannot be changed directly.</p>
            </div>
            
            <div>
              <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-2 ml-1">System Role</label>
              <input 
                disabled value={user?.role?.name || "User"}
                className="w-full px-4 py-3 bg-surface-container opacity-60 border-none rounded-lg text-on-surface cursor-not-allowed uppercase font-bold text-xs" 
              />
            </div>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-2xl border border-blue-900/5 shadow-sm">
          <h3 className="text-lg font-bold text-primary mb-6">Application Preferences</h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-3 ml-1">Color Theme</label>
              <div className="flex gap-4">
                <button type="button" onClick={() => setTheme('light')} className={`px-6 py-3 rounded-xl border-2 font-bold text-sm cursor-pointer transition-colors ${theme === 'light' ? 'border-primary bg-primary-fixed text-primary' : 'border-surface-container text-outline hover:border-primary/40'}`}>
                  Light Default
                </button>
                <button type="button" onClick={() => setTheme('dark')} className={`px-6 py-3 rounded-xl border-2 font-bold text-sm cursor-pointer transition-colors ${theme === 'dark' ? 'border-primary bg-primary-fixed text-primary' : 'border-surface-container text-outline hover:border-primary/40'}`}>
                  Dark Mode
                </button>
                <button type="button" onClick={() => setTheme('system')} className={`px-6 py-3 rounded-xl border-2 font-bold text-sm cursor-pointer transition-colors ${theme === 'system' ? 'border-primary bg-primary-fixed text-primary' : 'border-surface-container text-outline hover:border-primary/40'}`}>
                  System Sync
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-surface-container">
              <label className="flex items-center gap-4 cursor-pointer group">
                <div className="relative">
                  <input type="checkbox" className="sr-only" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
                  <div className={`block w-14 h-8 rounded-full transition-colors ${notifications ? 'bg-primary' : 'bg-surface-container-highest'}`}></div>
                  <div className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${notifications ? 'translate-x-6' : ''}`}></div>
                </div>
                <div>
                  <p className="font-bold text-primary">Email Notifications</p>
                  <p className="text-xs text-outline font-medium">Receive daily digests and critical intelligence alerts.</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4">
          <button type="button" className="px-6 py-3 font-bold text-outline hover:bg-surface-container rounded-lg transition-colors cursor-pointer">Discard</button>
          <button type="submit" className="px-8 py-3 bg-tertiary text-white font-bold rounded-lg shadow-md hover:opacity-90 transition-opacity cursor-pointer">Save Preferences</button>
        </div>
      </form>
    </div>
  );
}
