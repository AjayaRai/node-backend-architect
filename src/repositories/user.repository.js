const users = require("../data/users");

const findAll = async () => {
  return users;
};

const findById = async (id) => {
  return users.find((user) => user.id === id) || null;
};

const create = async (userData) => {
  const newUser = {
    id: users.length + 1,
    ...userData,
  };

  users.push(newUser);
  return newUser;
};

module.exports = {
  findAll,
  findById,
  create,
};
