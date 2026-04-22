import { useState, useEffect } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

interface Client {
  id: string;
  name: string;
  contact_person: string;
  active_cases: number;
  status: string;
  retention_risk: string;
  avg_value: number;
  compliance_rate: string;
  image_url: string;
}

export default function Clients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newClient, setNewClient] = useState({ name: '', contact_person: '' });
  const [loading, setLoading] = useState(true);

  const fetchClients = async () => {
    try {
      const res = await api.get("/clients/");
      setClients(res.data);
    } catch {
      toast.error("Failed to load clients.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleAddClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClient.name || !newClient.contact_person) {
      toast.error("Name and contact person are required.");
      return;
    }
    try {
      await api.post("/clients/", { ...newClient, status: 'Active', active_cases: 1 });
      toast.success("Client added successfully!");
      setIsAdding(false);
      setNewClient({ name: '', contact_person: '' });
      fetchClients();
    } catch {
      toast.error("Failed to add client.");
    }
  };

  return (
    <>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-primary tracking-tight mb-2">Client Management</h2>
          <p className="text-on-surface-variant font-medium max-w-md">Orchestrate your firm's relationships with live data bindings.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setIsAdding(!isAdding)} className="px-5 py-2.5 bg-tertiary text-white rounded-lg font-headline font-bold text-sm shadow-md flex items-center gap-2 hover:opacity-90 transition-opacity cursor-pointer">
            <span className="material-symbols-outlined text-[18px]" data-icon={isAdding ? 'close' : 'person_add'}>{isAdding ? 'close' : 'person_add'}</span>
            {isAdding ? 'Cancel' : 'Add Client'}
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-blue-900/5 mb-8">
          <h3 className="font-bold text-primary mb-4">Register New Client</h3>
          <form className="space-y-4" onSubmit={handleAddClient}>
            <div>
              <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-1">Entity / Client Name</label>
              <input value={newClient.name} onChange={e => setNewClient({ ...newClient, name: e.target.value })} className="w-full px-4 py-2 bg-surface-container-highest border-none rounded-lg text-sm" placeholder="E.g. Nexus Bio-Tech Ltd" />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-outline uppercase tracking-widest mb-1">Primary Contact</label>
              <input value={newClient.contact_person} onChange={e => setNewClient({ ...newClient, contact_person: e.target.value })} className="w-full px-4 py-2 bg-surface-container-highest border-none rounded-lg text-sm" placeholder="Name of primary contact" />
            </div>
            <button type="submit" className="bg-tertiary text-white px-6 py-2 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity cursor-pointer">Save Client</button>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center p-12"><span className="material-symbols-outlined animate-spin text-4xl text-primary" data-icon="sync">sync</span></div>
      ) : (
        <div className="grid grid-cols-12 gap-6">
          {clients.length === 0 ? (
            <div className="col-span-12 p-8 text-center text-outline bg-surface-container-lowest rounded-2xl border border-blue-900/5">
              No clients found. Add a client to view their profiles.
            </div>
          ) : (
            clients.map(client => (
              <div key={client.id} className="col-span-12 lg:col-span-4 group cursor-pointer">
                <div className="bg-surface-container-lowest rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1 border border-blue-900/5">
                  <div className="h-32 bg-slate-100 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent z-10"></div>
                    <div className="w-full h-full bg-gradient-to-tr from-primary-fixed to-secondary-container"></div>
                    <div className="absolute -bottom-6 left-6 z-20">
                      {client.image_url ? (
                        <img src={client.image_url} alt={client.name} className="w-16 h-16 rounded-xl object-cover ring-4 ring-surface-container-lowest shadow-md" />
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center font-bold text-2xl text-primary ring-4 ring-surface-container-lowest shadow-md">
                          {client.name.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="pt-10 pb-6 px-6">
                    <h3 className="text-lg font-bold text-primary mb-1 truncate">{client.name}</h3>
                    <p className="text-sm text-outline mb-4">Contact: {client.contact_person}</p>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-outline tracking-wider">Active Cases</p>
                        <p className="text-lg font-black text-blue-900">{client.active_cases}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-outline tracking-wider">Status</p>
                        <p className={`text-sm font-semibold flex items-center gap-1 ${client.status === 'Active' ? 'text-green-600' : 'text-amber-600'}`}>
                          <span className={`w-2 h-2 rounded-full ${client.status === 'Active' ? 'bg-green-600' : 'bg-amber-600'}`}></span> {client.status}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-4 border-t border-slate-50">
                      <button className="flex-1 py-2 text-[11px] font-bold uppercase tracking-widest text-blue-900 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">View Details</button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </>
  );
}
