const items = require("../data/items");

const findAll = async () => {
  return items;
};

const findById = async (id) => {
  return items.find((item) => item.id === id) || null;
};

module.exports = {
  findAll,
  findById,
};
