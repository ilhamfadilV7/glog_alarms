const { ApiResponse } = require('../utils/ApiResponse');

// Mock in-memory store
const users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
];

const listUsers = (req, res) => {
  res.json(ApiResponse.success(users));
};

const createUser = (req, res, next) => {
  try {
    const { name, email } = req.body;
    const id = users.length ? users[users.length - 1].id + 1 : 1;
    const user = { id, name, email };
    users.push(user);
    res.status(201).json(ApiResponse.success(user, 'User created'));
  } catch (err) {
    next(err);
  }
};

module.exports = { listUsers, createUser };
