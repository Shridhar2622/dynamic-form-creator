import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Send, ArrowLeft } from 'lucide-react';

export default function FormView() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchForm();
  }, [id]);

  const fetchForm = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/forms/${id}`, { withCredentials: true });
      setForm(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAnswerChange = (qId, value) => {
    setAnswers({ ...answers, [qId]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post('http://localhost:5000/api/submissions', {
        formId: parseInt(id),
        answers
      }, { withCredentials: true });
      navigate('/student');
    } catch (err) {
      alert(err.response?.data?.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (!form) return <p>Loading form...</p>;

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <button onClick={() => navigate('/student')} className="btn btn-outline" style={{ marginBottom: '1.5rem', border: 'none' }}>
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      <div className="card" style={{ marginBottom: '2rem', borderTop: '8px solid var(--primary)' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>{form.title}</h1>
        <p style={{ color: '#64748b', whiteSpace: 'pre-wrap' }}>{form.description}</p>
      </div>

      <form onSubmit={handleSubmit}>
        {form.questions.map(q => (
          <div key={q.id} className="card" style={{ marginBottom: '1.5rem' }}>
            <label style={{ fontWeight: '600', display: 'block', marginBottom: '1rem' }}>{q.title}</label>
            
            {q.type === 'SHORT_TEXT' && (
              <input type="text" onChange={e => handleAnswerChange(q.id, e.target.value)} required />
            )}
            
            {q.type === 'LONG_TEXT' && (
              <textarea onChange={e => handleAnswerChange(q.id, e.target.value)} required style={{ minHeight: '100px' }} />
            )}
            
            {(q.type === 'MULTIPLE_CHOICE' || q.type === 'DROPDOWN') && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {q.metadata.options.map((opt, idx) => (
                  <label key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input 
                      type="radio" 
                      name={`q-${q.id}`} 
                      value={opt} 
                      onChange={e => handleAnswerChange(q.id, e.target.value)} 
                      required 
                      style={{ width: 'auto', marginTop: 0 }}
                    />
                    {opt}
                  </label>
                ))}
              </div>
            )}

            {q.type === 'CHECKBOX' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {q.metadata.options.map((opt, idx) => (
                  <label key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                    <input 
                      type="checkbox" 
                      value={opt} 
                      onChange={e => {
                        const current = answers[q.id] || [];
                        const next = e.target.checked 
                          ? [...current, opt] 
                          : current.filter(o => o !== opt);
                        handleAnswerChange(q.id, next);
                      }} 
                      style={{ width: 'auto', marginTop: 0 }}
                    />
                    {opt}
                  </label>
                ))}
              </div>
            )}

            {q.type === 'NUMBER' && (
              <input type="number" onChange={e => handleAnswerChange(q.id, e.target.value)} required />
            )}

            {q.type === 'DATE' && (
              <input type="date" onChange={e => handleAnswerChange(q.id, e.target.value)} required />
            )}

            {q.type === 'EMAIL' && (
              <input type="email" onChange={e => handleAnswerChange(q.id, e.target.value)} required />
            )}
          </div>
        ))}

        <div style={{ textAlign: 'right', paddingBottom: '3rem' }}>
          <button type="submit" className="btn btn-primary" disabled={submitting} style={{ padding: '0.75rem 2.5rem', fontSize: '1.1rem' }}>
            {submitting ? 'Submitting...' : <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Send size={18} /> Submit Response</span>}
          </button>
        </div>
      </form>
    </div>
  );
}
