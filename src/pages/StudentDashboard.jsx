import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FileText, CheckCircle, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StudentDashboard() {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/student/forms', { withCredentials: true });
      setForms(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.875rem', fontWeight: '700' }}>Student Portal</h1>
        <p style={{ color: '#64748b' }}>Active forms and surveys for your section.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
        {loading ? (
          <p>Loading your forms...</p>
        ) : (
          forms.map(form => (
            <div key={form.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: form.hasSubmitted ? 0.8 : 1 }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ background: form.hasSubmitted ? '#dcfce7' : '#eff6ff', padding: '0.75rem', borderRadius: '12px', color: form.hasSubmitted ? '#166534' : '#3b82f6' }}>
                  <FileText size={24} />
                </div>
                <div>
                  <h3 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{form.title}</h3>
                  <div style={{ display: 'flex', gap: '1rem', color: '#64748b', fontSize: '0.875rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      By {form.creator.name}
                    </span>
                    {form.expiryDate && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Clock size={14} /> Due {new Date(form.expiryDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              <div>
                {form.hasSubmitted ? (
                  <div className="badge badge-submitted" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <CheckCircle size={14} /> Submitted
                  </div>
                ) : (
                  <Link to={`/student/form/${form.id}`} className="btn btn-primary" style={{ gap: '0.5rem' }}>
                    View Form <ChevronRight size={18} />
                  </Link>
                )}
              </div>
            </div>
          ))
        )}
        
        {!loading && forms.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', background: '#f8fafc', borderRadius: '12px' }}>
            <p style={{ color: '#64748b' }}>No active forms for your section at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
