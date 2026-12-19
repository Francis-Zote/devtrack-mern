import mongoose from 'mongoose';
import Task from '../models/Task.js';
import Project from '../models/Project.js';

export async function listTasks(req, res, next) {
  try {
    const filter = { owner: req.user.id };
    if (req.query.project) filter.project = req.query.project;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.search) filter.title = { $regex: req.query.search, $options: 'i' };
    const tasks = await Task.find(filter).populate('project', 'name').sort({ updatedAt: -1 });
    res.json({ tasks });
  } catch (error) { next(error); }
}

export async function createTask(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.body.project)) return res.status(400).json({ message: 'Invalid project ID' });
    const project = await Project.findOne({ _id: req.body.project, owner: req.user.id });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    const task = await Task.create({
      ...req.body, dueDate: req.body.dueDate || null,
      owner: req.user.id, project: project.id
    });
    res.status(201).json({ task: await task.populate('project', 'name') });
  } catch (error) { next(error); }
}

export async function updateTask(req, res, next) {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.user.id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    Object.assign(task, req.body);
    await task.save();
    res.json({ task: await task.populate('project', 'name') });
  } catch (error) { next(error); }
}

export async function deleteTask(req, res, next) {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (error) { next(error); }
}
