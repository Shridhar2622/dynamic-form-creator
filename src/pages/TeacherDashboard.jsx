import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus, BarChart2, FileText, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TeacherDashboard() {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/teacher/forms', { withCredentials: true });
      setForms(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: '700' }}>Teacher Dashboard</h1>
          <p style={{ color: '#64748b' }}>Manage your dynamic forms and view student analytics.</p>
        </div>
        <Link to="/teacher/create" className="btn btn-primary" style={{ gap: '0.5rem' }}>
          <Plus size={20} /> Create New Form
        </Link>
      </div>

      <div className="analytics-grid">
        <div className="card stat-card">
          <div style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Total Forms</div>
          <div className="stat-value">{forms.length}</div>
        </div>
        <div className="card stat-card">
          <div style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Total Submissions</div>
          <div className="stat-value">{forms.reduce((acc, f) => acc + f._count.submissions, 0)}</div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Your Forms</h2>
      {loading ? (
        <p>Loading forms...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
          {forms.map(form => (
            <div key={form.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{form.title}</h3>
                <div style={{ display: 'flex', gap: '1.5rem', color: '#64748b', fontSize: '0.875rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Users size={16} /> Section {form.targetSection || 'All'}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Clock size={16} /> {new Date(form.createdAt).toLocaleDateString()}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <FileText size={16} /> {form._count.submissions} Submissions
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <Link to={`/teacher/analytics/${form.id}`} className="btn btn-outline" style={{ gap: '0.5rem' }}>
                  <BarChart2 size={18} /> Analytics
                </Link>
              </div>
            </div>
          ))}
          {forms.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem', background: '#f8fafc', borderRadius: '12px', border: '2px dashed #e2e8f0' }}>
              <p style={{ color: '#64748b' }}>You haven't created any forms yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
