import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = { title: '', description: '', project: '', priority: 'medium', status: 'todo', dueDate: '' };

export default function TaskModal({ open, onClose, onSave, projects, task }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) setForm(task ? {
      title: task.title, description: task.description || '', project: task.project?._id || task.project || '',
      priority: task.priority, status: task.status,
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ''
    } : { ...empty, project: projects[0]?._id || '' });
    setError('');
  }, [open, task, projects]);

  if (!open) return null;
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError('');
    try {
      const payload = { ...form, dueDate: form.dueDate ? new Date(`${form.dueDate}T00:00:00.000Z`).toISOString() : null };
      if (task) delete payload.project;
      await onSave(payload);
      onClose();
    } catch (err) { setError(err.response?.data?.message || 'Could not save task'); }
  }

  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <form className="modal" onSubmit={submit}>
      <div className="modal-head"><h2>{task ? 'Edit task' : 'Create a task'}</h2><button type="button" className="icon-button" onClick={onClose}><X size={19}/></button></div>
      {error && <div className="alert">{error}</div>}
      <label>Task title<input name="title" value={form.title} onChange={change} minLength="2" maxLength="140" required placeholder="e.g. Build authentication flow"/></label>
      <label>Description<textarea name="description" value={form.description} onChange={change} rows="3" placeholder="Add context or acceptance criteria"/></label>
      {!task && <label>Project<select name="project" value={form.project} onChange={change} required><option value="">Select a project</option>{projects.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}</select></label>}
      <div className="form-grid">
        <label>Priority<select name="priority" value={form.priority} onChange={change}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></label>
        <label>Status<select name="status" value={form.status} onChange={change}><option value="todo">To Do</option><option value="in_progress">In Progress</option><option value="review">Review</option><option value="done">Done</option></select></label>
      </div>
      <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change}/></label>
      <div className="modal-actions"><button type="button" className="button button-ghost" onClick={onClose}>Cancel</button><button className="button button-primary" type="submit">{task ? 'Save changes' : 'Create task'}</button></div>
    </form>
  </div>;
}
