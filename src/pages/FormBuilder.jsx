import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Save, X, ChevronDown, Type, List, CheckSquare, Star, Mail, Hash, Calendar } from 'lucide-react';

const QUESTION_TYPES = [
  { id: 'SHORT_TEXT', label: 'Short Text', icon: <Type size={18} /> },
  { id: 'LONG_TEXT', label: 'Long Text', icon: <List size={18} /> },
  { id: 'MULTIPLE_CHOICE', label: 'Multiple Choice', icon: <ChevronDown size={18} /> },
  { id: 'CHECKBOX', label: 'Checkboxes', icon: <CheckSquare size={18} /> },
  { id: 'NUMBER', label: 'Number', icon: <Hash size={18} /> },
  { id: 'EMAIL', label: 'Email', icon: <Mail size={18} /> },
  { id: 'DATE', label: 'Date', icon: <Calendar size={18} /> },
  { id: 'RATING', label: 'Rating', icon: <Star size={18} /> },
];

export default function FormBuilder() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetSemester, setTargetSemester] = useState('1');
  const [targetSection, setTargetSection] = useState('A');
  const [expiryDate, setExpiryDate] = useState('');
  const [questions, setQuestions] = useState([]);
  const navigate = useNavigate();

  const addQuestion = (type) => {
    setQuestions([...questions, {
      type,
      title: '',
      metadata: { options: type === 'MULTIPLE_CHOICE' || type === 'CHECKBOX' || type === 'DROPDOWN' ? ['Option 1'] : [] }
    }]);
  };

  const updateQuestion = (index, updates) => {
    const newQuestions = [...questions];
    newQuestions[index] = { ...newQuestions[index], ...updates };
    setQuestions(newQuestions);
  };

  const removeQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const addOption = (qIndex) => {
    const q = questions[qIndex];
    const options = [...q.metadata.options, `Option ${q.metadata.options.length + 1}`];
    updateQuestion(qIndex, { metadata: { ...q.metadata, options } });
  };

  const updateOption = (qIndex, optIndex, value) => {
    const q = questions[qIndex];
    const options = [...q.metadata.options];
    options[optIndex] = value;
    updateQuestion(qIndex, { metadata: { ...q.metadata, options } });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (questions.length === 0) return alert('Add at least one question');
    
    try {
      await axios.post('http://localhost:5000/api/forms', {
        title,
        description,
        questions,
        targetSemester,
        targetSection,
        expiryDate
      }, { withCredentials: true });
      navigate('/teacher');
    } catch (err) {
      alert('Failed to save form');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Create New Form</h1>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => navigate('/teacher')} className="btn btn-outline"><X size={18} /> Cancel</button>
          <button onClick={handleSubmit} className="btn btn-primary"><Save size={18} /> Publish Form</button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <div className="form-group">
          <label style={{ fontWeight: '600' }}>Form Title</label>
          <input 
            type="text" 
            placeholder="e.g. Mid-Semester Feedback" 
            value={title} 
            onChange={e => setTitle(e.target.value)} 
            required 
            style={{ fontSize: '1.25rem', fontWeight: '600' }}
          />
        </div>
        <div className="form-group">
          <label style={{ fontWeight: '600' }}>Description (Optional)</label>
          <textarea 
            placeholder="Tell students what this form is about..." 
            value={description} 
            onChange={e => setDescription(e.target.value)}
            style={{ minHeight: '80px' }}
          />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label style={{ fontSize: '0.875rem', fontWeight: '600' }}>Target Semester</label>
            <select value={targetSemester} onChange={e => setTargetSemester(e.target.value)}>
              {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>Semester {s}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label style={{ fontSize: '0.875rem', fontWeight: '600' }}>Target Section</label>
            <select value={targetSection} onChange={e => setTargetSection(e.target.value)}>
              {['A', 'B', 'C', 'D'].map(s => <option key={s} value={s}>Section {s}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label style={{ fontSize: '0.875rem', fontWeight: '600' }}>Expiry Date</label>
            <input type="datetime-local" value={expiryDate} onChange={e => setExpiryDate(e.target.value)} />
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Questions</h2>
        {questions.map((q, i) => (
          <div key={i} className="card" style={{ marginBottom: '1rem', borderLeft: '4px solid var(--primary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#eff6ff', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '600' }}>
                {QUESTION_TYPES.find(t => t.id === q.type)?.icon}
                {q.type.replace('_', ' ')}
              </div>
              <button onClick={() => removeQuestion(i)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}>
                <Trash2 size={18} />
              </button>
            </div>
            
            <input 
              type="text" 
              placeholder="Enter your question here..." 
              value={q.title} 
              onChange={e => updateQuestion(i, { title: e.target.value })}
              style={{ marginBottom: '1rem', fontWeight: '500' }}
            />

            {(q.type === 'MULTIPLE_CHOICE' || q.type === 'CHECKBOX' || q.type === 'DROPDOWN') && (
              <div style={{ paddingLeft: '1rem', borderLeft: '2px solid #e2e8f0' }}>
                {q.metadata.options.map((opt, optIdx) => (
                  <div key={optIdx} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <input 
                      type="text" 
                      value={opt} 
                      onChange={e => updateOption(i, optIdx, e.target.value)}
                      style={{ padding: '0.4rem', fontSize: '0.9rem' }}
                    />
                  </div>
                ))}
                <button onClick={() => addOption(i)} className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem' }}>
                  <Plus size={14} /> Add Option
                </button>
              </div>
            )}
          </div>
        ))}

        <div style={{ background: 'white', padding: '1rem', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
          {QUESTION_TYPES.map(type => (
            <button 
              key={type.id} 
              onClick={() => addQuestion(type.id)}
              className="btn btn-outline"
              style={{ flexDirection: 'column', padding: '1rem', gap: '0.5rem', fontSize: '0.75rem' }}
            >
              {type.icon}
              {type.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
