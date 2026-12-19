import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, CircleDot, FolderKanban, ListTodo, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import TaskModal from '../components/TaskModal';

const statusLabel = { todo: 'To Do', in_progress: 'In Progress', review: 'Review', done: 'Done' };

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [modal, setModal] = useState(false);
  const [error, setError] = useState('');

  async function load() {
    try {
      const [s, t, p] = await Promise.all([api.get('/dashboard/summary'), api.get('/tasks'), api.get('/projects')]);
      setSummary(s.data.summary); setTasks(t.data.tasks.slice(0, 5)); setProjects(p.data.projects);
    } catch { setError('Could not load your dashboard. Check that the API server is running.'); }
  }
  useEffect(() => { load(); }, []);

  async function createTask(payload) { await api.post('/tasks', payload); await load(); }

  return <div>
    <div className="page-heading"><div><div className="eyebrow">WORKSPACE OVERVIEW</div><h1>Good work starts with a clear plan.</h1><p className="muted">Here’s what’s happening across your workspace.</p></div><button className="button button-primary" onClick={() => setModal(true)}><Plus size={17}/> New task</button></div>
    {error && <div className="alert">{error}</div>}
    <div className="stats-grid">
      <Stat icon={<FolderKanban/>} label="Active projects" value={summary?.projectCount ?? '—'} tone="blue"/>
      <Stat icon={<ListTodo/>} label="Total tasks" value={summary?.taskCount ?? '—'} tone="purple"/>
      <Stat icon={<CircleDot/>} label="Open tasks" value={summary?.openTasks ?? '—'} tone="amber"/>
      <Stat icon={<CheckCircle2/>} label="Completed" value={summary?.completedTasks ?? '—'} tone="green"/>
    </div>
    <div className="content-grid">
      <section className="panel">
        <div className="panel-heading"><div><h2>Recent tasks</h2><p className="muted">Your latest updates</p></div><Link to="/tasks" className="text-link">View board <ArrowUpRight size={15}/></Link></div>
        {tasks.length ? <div className="task-list">{tasks.map(task => <div className="task-row" key={task._id}><div className="task-dot"/><div className="task-info"><strong>{task.title}</strong><span>{task.project?.name || 'Project'} · {statusLabel[task.status]}</span></div><span className={`priority priority-${task.priority}`}>{task.priority}</span></div>)}</div> : <Empty text="No tasks yet. Create your first task to get started."/>}
      </section>
      <section className="panel">
        <div className="panel-heading"><div><h2>Your projects</h2><p className="muted">Active workspaces</p></div><Link to="/projects" className="text-link">All projects <ArrowUpRight size={15}/></Link></div>
        {projects.length ? <div className="project-mini-list">{projects.slice(0, 4).map(p => <Link to="/projects" className="project-mini" key={p._id}><div className="project-icon"><FolderKanban size={18}/></div><div><strong>{p.name}</strong><span>{p.description || 'No description added'}</span></div><ArrowUpRight size={16}/></Link>)}</div> : <Empty text="Create a project to organize your work."/>}
      </section>
    </div>
    <TaskModal open={modal} onClose={() => setModal(false)} onSave={createTask} projects={projects}/>
  </div>;
}

function Stat({ icon, label, value, tone }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div></div>;
}
function Empty({ text }) { return <div className="empty-state">{text}</div>; }
