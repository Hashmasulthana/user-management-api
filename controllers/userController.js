const { v4: uuidv4 } = require("uuid");
const { readUsers, writeUsers } = require("../utils/fileHandler");

// GET 
const getUsers = async (req, res) => {
  let users = await readUsers();

  const { search, sort, order } = req.query;

  // search 
  if (search) {
    users = users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  // sorting
  if (sort === "name" || sort === "company") {
    users.sort((a, b) => {
      if (order === "desc") {
        return b[sort].localeCompare(a[sort]);
      }
      return a[sort].localeCompare(b[sort]);
    });
  }

  res.json({ success: true, data: users });
};

// GET /users/:id
const getUserById = async (req, res) => {
  const users = await readUsers();
  const user = users.find(u => u.id === req.params.id);

  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  res.json({ success: true, data: user });
};

// POST 
const createUser = async (req, res) => {
  const users = await readUsers();

  const { name, email, phone, company } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Name and Email are required"
    });
  }

  const newUser = {
    id: uuidv4(),
    name,
    email,
    phone,
    company
  };

  users.push(newUser);
  await writeUsers(users);

  res.status(201).json({ success: true, data: newUser });
};

// PUT 
const updateUser = async (req, res) => {
  const users = await readUsers();
  const index = users.findIndex(u => u.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  users[index] = { ...users[index], ...req.body };

  await writeUsers(users);

  res.json({ success: true, data: users[index] });
};

// DELETE 
const deleteUser = async (req, res) => {
  let users = await readUsers();

  const newUsers = users.filter(u => u.id !== req.params.id);

  if (users.length === newUsers.length) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  await writeUsers(newUsers);

  res.json({ success: true, message: "User deleted" });
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};