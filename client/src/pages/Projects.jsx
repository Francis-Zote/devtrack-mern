import { useEffect, useState } from 'react';
import { FolderKanban, Plus, Trash2 } from 'lucide-react';
import api from '../services/api';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function load() {
    try { const { data } = await api.get('/projects'); setProjects(data.projects); }
    catch { setError('Unable to load projects.'); }
  }
  useEffect(() => { load(); }, []);

  async function create(e) {
    e.preventDefault(); setBusy(true); setError('');
    try { await api.post('/projects', form); setForm({ name: '', description: '' }); await load(); }
    catch (err) { setError(err.response?.data?.message || 'Could not create project'); }
    finally { setBusy(false); }
  }
  async function remove(id) {
    if (!window.confirm('Delete this project and all its tasks?')) return;
    try { await api.delete(`/projects/${id}`); await load(); }
    catch (err) { setError(err.response?.data?.message || 'Could not delete project'); }
  }

  return <div>
    <div className="page-heading"><div><div className="eyebrow">ORGANIZE YOUR WORK</div><h1>Projects</h1><p className="muted">Keep related tasks together and track the work that matters.</p></div></div>
    {error && <div className="alert">{error}</div>}
    <section className="panel create-panel"><div className="panel-heading"><div><h2>Create a project</h2><p className="muted">Start with a name and a short description.</p></div><div className="project-icon"><Plus/></div></div>
      <form className="inline-form" onSubmit={create}><input value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Project name" minLength="2" maxLength="100" required/><input value={form.description} onChange={e => setForm({...form, description:e.target.value})} placeholder="Description (optional)" maxLength="1000"/><button className="button button-primary" disabled={busy}><Plus size={16}/> Create</button></form>
    </section>
    <div className="section-title"><h2>All projects</h2><span className="count-pill">{projects.length}</span></div>
    <div className="project-grid">{projects.map(p => <article className="project-card" key={p._id}><div className="project-card-top"><div className="project-icon"><FolderKanban/></div><button className="icon-button danger" onClick={() => remove(p._id)} title="Delete project"><Trash2 size={17}/></button></div><h3>{p.name}</h3><p>{p.description || 'No description provided.'}</p><div className="project-card-foot"><span className={`status-pill ${p.status}`}>{p.status}</span><span>{new Date(p.createdAt).toLocaleDateString()}</span></div></article>)}</div>
    {!projects.length && <div className="panel empty-state">No projects yet. Create your first project above.</div>}
  </div>;
}
