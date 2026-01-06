const User = require("../models/User");

async function createUser(req, res, next) {
  try {
    const { name, email, role } = req.body || {};
    if (!name || !email) {
      const err = new Error("name and email are required");
      err.status = 400;
      throw err;
    }
    const user = await User.create({ name, email, role });
    return res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}

async function updateUser(req, res, next) {
  try {
    const { id } = req.params;
    const { name, email, role } = req.body || {};

    const update = {};
    if (name !== undefined) update.name = name;
    if (email !== undefined) update.email = email;
    if (role !== undefined) update.role = role;

    const user = await User.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    });
    if (!user) {
      const err = new Error("User not found");
      err.status = 404;
      throw err;
    }
    return res.json(user);
  } catch (err) {
    next(err);
  }
}

async function listUsers(req, res, next) {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 10, 1),
      100
    );
    const sort = req.query.sort || "-createdAt";

    const [items, total] = await Promise.all([
      User.find()
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit),
      User.countDocuments(),
    ]);

    return res.json({
      page,
      limit,
      total,
      items,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createUser,
  updateUser,
  listUsers,
};
