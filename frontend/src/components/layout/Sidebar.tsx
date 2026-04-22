import { NavLink } from "react-router-dom";
import { useStore } from "../../store";

const allNavItems = [
  { name: "Dashboard", path: "/dashboard", icon: "dashboard" },
  { name: "Cases", path: "/cases", icon: "gavel" },
  { name: "Clients", path: "/clients", icon: "group" },
  { name: "Documents", path: "/documents", icon: "description" },
  { name: "Reports", path: "/reports", icon: "analytics" },
  { name: "Settings", path: "/settings", icon: "settings" },
];

export default function Sidebar() {
  const { user } = useStore();
  const roleName = user?.role?.name || "Admin";

  const navItems = allNavItems.filter((item) => {
    if (roleName === "Admin") return true;
    if (roleName === "Lawyer" && item.name === "Reports") return false;
    if (roleName === "Client" && ["Reports", "Clients"].includes(item.name)) return false;
    return true;
  });

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-slate-50 dark:bg-slate-900 flex flex-col p-4 border-r border-blue-900/5 z-50">
      <div className="mb-8 px-4">
        <h1 className="text-lg font-black text-blue-900 dark:text-amber-500">The Counsel</h1>
        <p className="font-manrope font-semibold tracking-wide uppercase text-[11px] text-blue-900/60">Legal Management</p>
      </div>
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "bg-blue-900 text-white rounded-full flex items-center px-4 py-2 my-1 shadow-md font-manrope font-semibold tracking-wide uppercase text-[11px] transition-transform scale-95"
                : "text-blue-900/60 dark:text-slate-400 flex items-center px-4 py-2 my-1 font-manrope font-semibold tracking-wide uppercase text-[11px] hover:bg-blue-100 dark:hover:bg-blue-800/30 transition-all rounded-full"
            }
          >
            <span className="material-symbols-outlined mr-3" data-icon={item.icon}>
              {item.icon}
            </span>
            {item.name}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto border-t border-blue-900/5 pt-4">
        {roleName !== "Client" && (
          <NavLink to="/cases" className="w-full bg-primary-container text-white py-3 rounded-xl font-manrope font-bold text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity mb-4 cursor-pointer">
            <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
            New Case
          </NavLink>
        )}
        <NavLink to="/help" className={({isActive}) => `text-blue-900/60 dark:text-slate-400 flex items-center px-4 py-2 font-manrope font-semibold tracking-wide uppercase text-[11px] hover:bg-blue-100 transition-all rounded-full ${isActive ? 'bg-blue-100' : ''}`}>
          <span className="material-symbols-outlined mr-3" data-icon="contact_support">contact_support</span>
          Help Center
        </NavLink>
      </div>
    </aside>
  );
}
