import React from 'react';
import { useState } from 'react';
import { Save, X, Footprints, Flame, Clock3 } from 'lucide-react';

const today = new Date().toISOString().slice(0, 10);
export default function ActivityForm({ initialData, onSave, onCancel }) {
  const [form, setForm] = useState({
    date: initialData?.date || today, type: initialData?.type || 'Walking',
    duration: initialData?.duration ?? '', steps: initialData?.steps ?? '', calories: initialData?.calories ?? ''
  });
  const [error, setError] = useState('');
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }));

  const submit = (event) => {
    event.preventDefault();
    if (!form.date || !form.type || form.duration === '' || form.steps === '' || form.calories === '') {
      setError('Please complete all fields before saving.'); return;
    }
    if ([form.duration, form.steps, form.calories].some(value => !Number.isFinite(Number(value)) || Number(value) < 0)) {
      setError('Please enter valid numbers (zero or greater) for your activity details.'); return;
    }
    if (Number(form.duration) <= 0) { setError('Workout duration must be greater than zero.'); return; }
    onSave({ ...form, duration: Number(form.duration), steps: Number(form.steps), calories: Number(form.calories) });
  };

  return <div className="form-layout">
    <div className="form-intro"><div className="form-illustration"><Footprints size={42}/></div><h2>{initialData ? 'Update your activity' : 'Every move matters.'}</h2><p>Record your workout details to keep your fitness journey on track.</p><div className="form-benefit"><span>✓</span> Track your daily progress</div><div className="form-benefit"><span>✓</span> Build healthy habits</div><div className="form-benefit"><span>✓</span> Celebrate every milestone</div></div>
    <form className="panel activity-form" onSubmit={submit}>
      <div className="form-title"><div><h3>Activity details</h3><p>Fields marked with * are required</p></div><span className="required-label">* REQUIRED</span></div>
      {error && <div className="form-error" role="alert">{error}</div>}
      <label className="field-label">Activity date *</label><input className="input-control" type="date" value={form.date} max={today} onChange={e => update('date', e.target.value)} required />
      <label className="field-label">Exercise type *</label><select className="input-control" value={form.type} onChange={e => update('type', e.target.value)}>{['Walking', 'Running', 'Cycling', 'Gym', 'Yoga', 'Swimming', 'Hiking', 'Other'].map(type => <option key={type}>{type}</option>)}</select>
      <div className="form-three">
        <div><label className="field-label"><Clock3 size={14}/> Duration (min) *</label><input className="input-control" type="number" min="1" placeholder="30" value={form.duration} onChange={e => update('duration', e.target.value)} required /></div>
        <div><label className="field-label"><Footprints size={14}/> Steps *</label><input className="input-control" type="number" min="0" placeholder="3000" value={form.steps} onChange={e => update('steps', e.target.value)} required /></div>
        <div><label className="field-label"><Flame size={14}/> Calories *</label><input className="input-control" type="number" min="0" placeholder="150" value={form.calories} onChange={e => update('calories', e.target.value)} required /></div>
      </div>
      <div className="form-actions"><button type="button" className="secondary-button" onClick={onCancel}><X size={16}/> Cancel</button><button type="submit" className="primary-button"><Save size={16}/> {initialData ? 'Save changes' : 'Add activity'}</button></div>
    </form>
  </div>;
}
