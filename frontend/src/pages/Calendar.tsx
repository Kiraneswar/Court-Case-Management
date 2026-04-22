import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import Sidebar from '../components/Sidebar';
import { useState, useEffect } from 'react';
import { X, Plus } from 'lucide-react';
import api from '../api';

const CalendarView = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [cases, setCases] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [hearing, setHearing] = useState({ case_id: '', date: '', courtroom: '' });

  const fetchData = async () => {
    try {
      const hearRes = await api.get('/hearings');
      const formatted = hearRes.data.map((h: any) => ({
        id: h.id,
        title: `Room: ${h.courtroom}`,
        date: new Date(h.date).toISOString().split('T')[0]
      }));
      setEvents(formatted);
      const caseRes = await api.get('/cases');
      setCases(caseRes.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/hearings/', {
        case_id: hearing.case_id,
        date: new Date(hearing.date).toISOString(),
        courtroom: hearing.courtroom
      });
      setShowModal(false);
      fetchData();
    } catch (err) { console.error("Scheduling failed", err); }
  };

  return (
    <div className="flex h-screen bg-brown-50">
      <Sidebar />
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <header className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-brown-900">Calendar</h1>
              <p className="text-brown-600">Schedule and track case hearings</p>
            </div>
            <button onClick={() => setShowModal(true)} className="bg-brown-600 hover:bg-brown-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <Plus size={20} /> Schedule Hearing
            </button>
          </header>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-brown-100">
            <FullCalendar
              plugins={[dayGridPlugin, timeGridPlugin]}
              initialView="dayGridMonth"
              events={events}
              headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek' }}
              height="800px"
              eventColor="#8b5a45"
            />
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 relative shadow-xl">
              <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-gray-400"><X size={24} /></button>
              <h2 className="text-2xl font-bold text-brown-900 mb-6">Schedule Hearing</h2>
              <form onSubmit={handleSchedule} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brown-700 mb-1">Select Case</label>
                  <select required className="w-full px-4 py-2 border rounded-lg focus:outline-none" value={hearing.case_id} onChange={e => setHearing({...hearing, case_id: e.target.value})}>
                    <option value="">Choose Case...</option>
                    {cases.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-700 mb-1">Date & Time</label>
                  <input type="datetime-local" required className="w-full px-4 py-2 border rounded-lg focus:outline-none" value={hearing.date} onChange={e => setHearing({...hearing, date: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-700 mb-1">Courtroom</label>
                  <select required className="w-full px-4 py-2 border rounded-lg focus:outline-none" value={hearing.courtroom} onChange={e => setHearing({...hearing, courtroom: e.target.value})}>
                    <option value="">Select Room...</option>
                    <option value="Courtroom A - Supreme Court">Courtroom A - Supreme Court</option>
                    <option value="Courtroom B - Civil Division">Courtroom B - Civil Division</option>
                    <option value="Courtroom C - Family Court">Courtroom C - Family Court</option>
                    <option value="Room 101 - Hearings">Room 101 - Hearings</option>
                    <option value="Room 302 - Arbitration">Room 302 - Arbitration</option>
                    <option value="Virtual Courtroom 1">Virtual Courtroom 1</option>
                    <option value="Chambers - Judge Judy">Chambers - Judge Judy</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-brown-600 text-white py-3 rounded-lg hover:bg-brown-700 font-medium">Schedule</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CalendarView;
