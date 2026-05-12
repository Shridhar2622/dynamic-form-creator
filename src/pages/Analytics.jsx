import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Users, FileText, Calendar } from 'lucide-react';

export default function Analytics() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAnalytics();
  }, [id]);

  const fetchAnalytics = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/forms/${id}/analytics`, { withCredentials: true });
      setForm(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading analytics...</p>;
  if (!form) return <p>Form not found</p>;

  return (
    <div>
      <button onClick={() => navigate('/teacher')} className="btn btn-outline" style={{ marginBottom: '1.5rem', border: 'none' }}>
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: '700' }}>{form.title}</h1>
          <p style={{ color: '#64748b' }}>Analytics and responses for this form.</p>
        </div>
        <button className="btn btn-outline" style={{ gap: '0.5rem' }}>
          <Download size={18} /> Export CSV
        </button>
      </div>

      <div className="analytics-grid">
        <div className="card stat-card">
          <div style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Responses</div>
          <div className="stat-value">{form.submissions.length}</div>
        </div>
        <div className="card stat-card">
          <div style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Target Section</div>
          <div className="stat-value">{form.targetSection || 'All'}</div>
        </div>
        <div className="card stat-card">
          <div style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Target Semester</div>
          <div className="stat-value">{form.targetSemester || 'All'}</div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>Submissions</h2>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
            <tr>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.875rem', color: '#64748b' }}>Student Name</th>
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.875rem', color: '#64748b' }}>VID</th>
              {form.questions.map(q => (
                <th key={q.id} style={{ textAlign: 'left', padding: '1rem', fontSize: '0.875rem', color: '#64748b' }}>{q.title}</th>
              ))}
              <th style={{ textAlign: 'left', padding: '1rem', fontSize: '0.875rem', color: '#64748b' }}>Submitted At</th>
            </tr>
          </thead>
          <tbody>
            {form.submissions.map(sub => (
              <tr key={sub.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '1rem', fontWeight: '500' }}>{sub.submitter.name}</td>
                <td style={{ padding: '1rem', color: '#64748b' }}>{sub.submitter.vid}</td>
                {form.questions.map(q => {
                  const ans = sub.answers.find(a => a.questionId === q.id);
                  return (
                    <td key={q.id} style={{ padding: '1rem' }}>
                      {ans ? (Array.isArray(ans.value) ? ans.value.join(', ') : ans.value) : '-'}
                    </td>
                  );
                })}
                <td style={{ padding: '1rem', color: '#64748b', fontSize: '0.875rem' }}>
                  {new Date(sub.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}
            {form.submissions.length === 0 && (
              <tr>
                <td colSpan={form.questions.length + 3} style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
                  No submissions yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
