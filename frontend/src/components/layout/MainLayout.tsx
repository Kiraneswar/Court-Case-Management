import { Outlet, NavLink } from "react-router-dom";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

export default function MainLayout() {
  return (
    <>
      <Sidebar />
      <main className="md:ml-64 min-h-screen flex flex-col relative overflow-y-auto hide-scrollbar pb-16 md:pb-0">
        <TopBar />
        <div className="p-8 space-y-8">
          <Outlet />
        </div>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 flex justify-around items-center px-4 py-3 border-t border-blue-900/5">
        <NavLink to="/dashboard" className={({isActive}) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-900' : 'text-slate-500'}`}>
          <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
          <span className="text-[10px] font-bold">HOME</span>
        </NavLink>
        <NavLink to="/cases" className={({isActive}) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-900 border-b-2 border-amber-500' : 'text-slate-500'}`}>
          <span className="material-symbols-outlined" data-icon="gavel" style={{ fontVariationSettings: "'FILL' 1" }}>gavel</span>
          <span className="text-[10px] font-bold">CASES</span>
        </NavLink>
        <button className="bg-primary-container text-white w-12 h-12 rounded-full -mt-8 shadow-lg flex items-center justify-center cursor-pointer">
          <span className="material-symbols-outlined" data-icon="add">add</span>
        </button>
        <NavLink to="/clients" className={({isActive}) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-900' : 'text-slate-500'}`}>
          <span className="material-symbols-outlined" data-icon="group">group</span>
          <span className="text-[10px] font-bold">CLIENTS</span>
        </NavLink>
        <NavLink to="/settings" className={({isActive}) => `flex flex-col items-center gap-1 ${isActive ? 'text-blue-900' : 'text-slate-500'}`}>
          <span className="material-symbols-outlined" data-icon="settings">settings</span>
          <span className="text-[10px] font-bold">SETTINGS</span>
        </NavLink>
      </nav>
    </>
  );
}
