import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import api from '../api';
import { Users as UsersIcon } from 'lucide-react';

const UsersList = () => {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    api.get('/users').then(res => setUsers(res.data)).catch(console.error);
  }, []);

  return (
    <div className="flex h-screen bg-brown-50">
      <Sidebar />
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-brown-900 flex items-center gap-3">
              <UsersIcon /> Database Users
            </h1>
            <p className="text-brown-600">View all registered users in the system</p>
          </header>
          
          <div className="bg-white rounded-2xl shadow-sm border border-brown-100 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-brown-50 text-brown-800 text-sm">
                <tr>
                  <th className="px-6 py-4 font-medium">Name</th>
                  <th className="px-6 py-4 font-medium">Email</th>
                  <th className="px-6 py-4 font-medium">Registered Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brown-100">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-brown-50">
                    <td className="px-6 py-4 font-medium text-brown-900">{u.name}</td>
                    <td className="px-6 py-4 text-brown-600">{u.email}</td>
                    <td className="px-6 py-4 text-brown-500">{new Date(u.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsersList;
