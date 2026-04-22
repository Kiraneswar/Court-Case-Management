import { useStore } from "../../store";

export default function TopBar() {
  const { user } = useStore();

  return (
    <header className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-md flex justify-between items-center px-8 py-3 w-full border-b border-blue-900/5 docked full-width top-0 sticky z-40 shadow-[0px_4px_20px_rgba(0,33,71,0.04)]">
      <div className="flex items-center gap-6">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined" data-icon="search">search</span>
          <input className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 w-80 text-sm font-body focus:ring-2 focus:ring-tertiary-container focus:bg-surface-container-lowest transition-all" placeholder="Search files, cases, or clients..." type="text"/>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-50 transition-colors rounded-full cursor-pointer relative">
          <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2 text-slate-500 hover:bg-slate-50 transition-colors rounded-full cursor-pointer">
          <span className="material-symbols-outlined" data-icon="help_outline">help_outline</span>
        </button>
        <div className="h-8 w-[1px] bg-blue-900/10 mx-2"></div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs font-bold text-blue-900">{user?.name || "User"}</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{user?.role?.name || "Client"}</p>
          </div>
          <img alt="User profile" className="w-10 h-10 rounded-full border-2 border-tertiary shadow-sm object-cover" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=256"/>
          <button 
            onClick={() => useStore.getState().logout()} 
            className="p-2 ml-2 text-error hover:bg-error/10 hover:text-red-700 transition-colors rounded-full cursor-pointer flex items-center justify-center"
            title="Sign Out"
          >
            <span className="material-symbols-outlined text-[20px]" data-icon="logout">logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
