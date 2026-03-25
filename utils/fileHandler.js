const fs = require("fs-extra");
const path = require("path");

const filePath = path.join(__dirname, "../data/users.json");

// read users
const readUsers = async () => {
  return await fs.readJson(filePath);
};

// write users
const writeUsers = async (data) => {
  await fs.writeJson(filePath, data, { spaces: 2 });
};

module.exports = { readUsers, writeUsers };