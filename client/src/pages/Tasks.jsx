import { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import api from '../services/api';
import TaskModal from '../components/TaskModal';

const columns = [
  { id: 'todo', label: 'To Do' }, { id: 'in_progress', label: 'In Progress' },
  { id: 'review', label: 'Review' }, { id: 'done', label: 'Done' }
];

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState('');
  const [error, setError] = useState('');

  async function load() {
    try {
      const [t, p] = await Promise.all([api.get('/tasks'), api.get('/projects')]);
      setTasks(t.data.tasks); setProjects(p.data.projects);
    } catch { setError('Unable to load tasks.'); }
  }
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => tasks.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) &&
    (!projectFilter || (t.project?._id || t.project) === projectFilter)
  ), [tasks, search, projectFilter]);

  async function save(payload) {
    if (editing) await api.patch(`/tasks/${editing._id}`, payload);
    else await api.post('/tasks', payload);
    setEditing(null); await load();
  }
  async function changeStatus(task, status) {
    try { await api.patch(`/tasks/${task._id}`, { status }); await load(); }
    catch (err) { setError(err.response?.data?.message || 'Could not update status'); }
  }
  async function remove(id) {
    if (!window.confirm('Delete this task?')) return;
    try { await api.delete(`/tasks/${id}`); await load(); }
    catch { setError('Could not delete task'); }
  }
  function edit(task) { setEditing(task); setModal(true); }
  function close() { setModal(false); setEditing(null); }

  return <div>
    <div className="page-heading"><div><div className="eyebrow">PLAN · TRACK · DELIVER</div><h1>Task board</h1><p className="muted">Move work forward, one task at a time.</p></div><button className="button button-primary" onClick={() => { setEditing(null); setModal(true); }} disabled={!projects.length}><Plus size={17}/> New task</button></div>
    {error && <div className="alert">{error}</div>}
    <div className="toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks…"/></div><select value={projectFilter} onChange={e => setProjectFilter(e.target.value)}><option value="">All projects</option>{projects.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}</select></div>
    {!projects.length && <div className="alert">Create a project before adding tasks.</div>}
    <div className="kanban-grid">{columns.map(column => {
      const items = filtered.filter(t => t.status === column.id);
      return <section className="kanban-column" key={column.id}><div className="column-heading"><div><span className={`column-indicator ${column.id}`}/>{column.label}</div><span className="count-pill">{items.length}</span></div>
        <div className="column-body">{items.map(task => <article className="task-card" key={task._id}>
          <div className="task-card-head"><span className={`priority priority-${task.priority}`}>{task.priority}</span><button className="icon-button tiny danger" onClick={() => remove(task._id)} title="Delete"><Trash2 size={15}/></button></div>
          <button className="task-title-button" onClick={() => edit(task)}>{task.title}</button>
          {task.description && <p>{task.description}</p>}
          <div className="task-card-meta"><span>{task.project?.name || 'Project'}</span>{task.dueDate && <span>{new Date(task.dueDate).toLocaleDateString()}</span>}</div>
          <select aria-label="Change task status" value={task.status} onChange={e => changeStatus(task, e.target.value)}><option value="todo">To Do</option><option value="in_progress">In Progress</option><option value="review">Review</option><option value="done">Done</option></select>
        </article>)}
        {!items.length && <div className="column-empty">No tasks here</div>}</div>
      </section>;
    })}</div>
    <TaskModal open={modal} onClose={close} onSave={save} projects={projects} task={editing}/>
  </div>;
}
