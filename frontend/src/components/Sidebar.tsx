import { Link, useLocation } from 'react-router-dom';
import { Home, Briefcase, FileText, Calendar, LogOut, Users } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { name: 'Dashboard', path: '/dashboard', icon: Home },
    { name: 'Cases', path: '/cases', icon: Briefcase },
    { name: 'Documents', path: '/documents', icon: FileText },
    { name: 'Calendar', path: '/calendar', icon: Calendar },
    { name: 'Users', path: '/users', icon: Users },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="h-screen w-64 bg-brown-900 text-brown-50 flex flex-col">
      <div className="p-6 text-2xl font-bold tracking-wider text-white border-b border-brown-700">
        CCMS
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname.startsWith(link.path);
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive ? 'bg-brown-700 text-white' : 'hover:bg-brown-800'
              }`}
            >
              <Icon size={20} />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-brown-700">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg hover:bg-brown-800 transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
