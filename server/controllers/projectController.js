import Project from '../models/Project.js';
import Task from '../models/Task.js';

export async function listProjects(req, res, next) {
  try {
    const projects = await Project.find({ owner: req.user.id }).sort({ updatedAt: -1 });
    res.json({ projects });
  } catch (error) { next(error); }
}

export async function createProject(req, res, next) {
  try {
    const project = await Project.create({ ...req.body, owner: req.user.id });
    res.status(201).json({ project });
  } catch (error) { next(error); }
}

export async function getProject(req, res, next) {
  try {
    const project = await Project.findOne({ _id: req.params.id, owner: req.user.id });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json({ project });
  } catch (error) { next(error); }
}

export async function updateProject(req, res, next) {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id }, req.body,
      { new: true, runValidators: true }
    );
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json({ project });
  } catch (error) { next(error); }
}

export async function deleteProject(req, res, next) {
  try {
    const project = await Project.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    await Task.deleteMany({ project: project.id, owner: req.user.id });
    res.json({ message: 'Project and its tasks deleted' });
  } catch (error) { next(error); }
}
