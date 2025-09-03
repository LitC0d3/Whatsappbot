const User = require("../models/User");

async function ensureUser(phone, name = null) {
  const [user] = await User.findOrCreate({
    where: { phone },
    defaults: { name, role: "user" }
  });
  return user;
}

async function registerUser(phone, name) {
  return await User.findOrCreate({ where: { phone }, defaults: { name } });
}

async function addUserAdmin(phone, name, role = "user") {
  const [user, created] = await User.findOrCreate({
    where: { phone },
    defaults: { name, role }
  });
  if (!created && (name || role)) {
    if (name) user.name = name;
    if (role) user.role = role;
    await user.save();
  }
  return user;
}

async function setRole(phone, role) {
  const user = await User.findOne({ where: { phone } });
  if (!user) return null;
  user.role = role;
  await user.save();
  return user;
}

async function getUser(phone) {
  return await User.findOne({ where: { phone } });
}

async function getAllUsers() {
  return await User.findAll({ order: [["registeredAt", "DESC"]] });
}

module.exports = {
  ensureUser, registerUser, addUserAdmin, setRole, getUser, getAllUsers
};
