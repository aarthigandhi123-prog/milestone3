const mongoose = require("mongoose");
const Task = require("../models/taskModel");

const validStatuses = ["Pending", "In Progress", "Completed"];
const validPriorities = ["Low", "Medium", "High"];
const allowedUpdateFields = ["title", "description", "status", "priority", "dueDate"];

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title is required and must be a non-empty string."
      });
    }

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate: dueDate || null
    });

    return res.status(201).json({
      success: true,
      message: "Task created successfully.",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks
const getTasks = async (req, res, next) => {
  try {
    const { status, priority, search, sort, page, limit } = req.query;
    const filter = {};

    if (status) {
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid status filter." });
      }
      filter.status = status;
    }

    if (priority) {
      if (!validPriorities.includes(priority)) {
        return res.status(400).json({ success: false, message: "Invalid priority filter." });
      }
      filter.priority = priority;
    }

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    const sortOptions = {
      latest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      dueDate: { dueDate: 1, createdAt: -1 },
      dueDateDesc: { dueDate: -1, createdAt: -1 }
    };

    if (sort && !sortOptions[sort]) {
      return res.status(400).json({
        success: false,
        message: "Invalid sort value. Use latest, oldest, dueDate or dueDateDesc."
      });
    }

    const pageNumber = Number.parseInt(page || "1", 10);
    const pageSize = Number.parseInt(limit || "20", 10);

    if (!Number.isInteger(pageNumber) || pageNumber < 1 ||
        !Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
      return res.status(400).json({
        success: false,
        message: "Page must be at least 1 and limit must be between 1 and 100."
      });
    }

    const [tasks, total] = await Promise.all([
      Task.find(filter)
        .sort(sortOptions[sort] || sortOptions.latest)
        .skip((pageNumber - 1) * pageSize)
        .limit(pageSize),
      Task.countDocuments(filter)
    ]);

    return res.status(200).json({
      success: true,
      message: "Tasks retrieved successfully.",
      count: tasks.length,
      pagination: {
        total,
        page: pageNumber,
        limit: pageSize,
        totalPages: Math.ceil(total / pageSize)
      },
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID." });
    }

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Task retrieved successfully.",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID." });
    }

    const updates = {};
    for (const field of allowedUpdateFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one valid field to update."
      });
    }

    if (Object.prototype.hasOwnProperty.call(updates, "title") &&
        (typeof updates.title !== "string" || !updates.title.trim())) {
      return res.status(400).json({ success: false, message: "Title cannot be empty." });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Task updated successfully.",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid task ID." });
    }

    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully.",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks/stats
const getTaskStats = async (req, res, next) => {
  try {
    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: "Pending" }),
      Task.countDocuments({ status: "In Progress" }),
      Task.countDocuments({ status: "Completed" })
    ]);

    return res.status(200).json({
      success: true,
      message: "Task summary retrieved successfully.",
      data: { total, pending, inProgress, completed }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats
};
