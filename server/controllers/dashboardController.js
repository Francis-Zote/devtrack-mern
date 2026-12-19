import Project from '../models/Project.js';
import Task from '../models/Task.js';

export async function summary(req, res, next) {
  try {
    const owner = req.user.id;
    const [projectCount, taskCount, openTasks, completedTasks, priorityCounts] = await Promise.all([
      Project.countDocuments({ owner, status: 'active' }),
      Task.countDocuments({ owner }),
      Task.countDocuments({ owner, status: { $ne: 'done' } }),
      Task.countDocuments({ owner, status: 'done' }),
      Task.aggregate([
        { $match: { owner: req.user._id } },
        { $group: { _id: '$priority', count: { $sum: 1 } } }
      ])
    ]);
    res.json({ summary: { projectCount, taskCount, openTasks, completedTasks, priorityCounts } });
  } catch (error) { next(error); }
}
