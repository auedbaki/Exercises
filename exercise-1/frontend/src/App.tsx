import { useState, useEffect } from 'react';
import { PlanView } from './components/PlanView';
import { fetchBookings, generatePlan } from './services/api';
import type { Booking, InspectionGroup } from './types';
import './styles.css';

export default function App() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [groups, setGroups] = useState<InspectionGroup[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchBookings().then(data => {
      setBookings(data);
      setSelected(new Set(data.map(b => b.id)));
      setLoading(false);
    });
  }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const { groups } = await generatePlan(Array.from(selected));
      setGroups(groups);
    } catch (e) {
      console.error(e);
    }
    setGenerating(false);
  };

  if (loading) return <div className="app"><p>Loading...</p></div>;

  if (groups) {
    return (
      <div className="app">
        <h1>Smart Planner</h1>
        <PlanView 
          groups={groups} 
          onSuccess={() => { setGroups(null); fetchBookings().then(setBookings); }}
          onCancel={() => setGroups(null)}
        />
      </div>
    );
  }

  return (
    <div className="app">
      <h1>Smart Planner</h1>
      
      <div className="toolbar">
        <span>{selected.size} of {bookings.length} selected</span>
        <button className="btn-primary" onClick={handleGenerate} disabled={generating || selected.size === 0}>
          {generating ? 'Generating...' : 'Generate Plan'}
        </button>
      </div>

      <table className="bookings-table">
        <thead>
          <tr>
            <th></th>
            <th>Booking</th>
            <th>Location</th>
            <th>Factory</th>
            <th>Product</th>
            <th>Date Range</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b.id} className={selected.has(b.id) ? 'selected' : ''}>
              <td>
                <input 
                  type="checkbox" 
                  checked={selected.has(b.id)}
                  onChange={() => {
                    const next = new Set(selected);
                    next.has(b.id) ? next.delete(b.id) : next.add(b.id);
                    setSelected(next);
                  }}
                />
              </td>
              <td>{b.bookingNumber}</td>
              <td>{b.locationCode}</td>
              <td>{b.factoryName}</td>
              <td>{b.productName}</td>
              <td>{new Date(b.requestStartDate).toLocaleDateString()} - {new Date(b.requestEndDate).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

