const itemRepository = require("../repositories/item.repository");
const ApiError = require("../utils/ApiError");
const httpStatus = require("../constants/httpStatus");

const getAllItems = async () => {
  return itemRepository.findAll();
};

const getItemById = async (id) => {
  const item = await itemRepository.findById(id);

  if (!item) {
    throw new ApiError(httpStatus.NOT_FOUND, "Item not found");
  }

  return item;
};

module.exports = {
  getAllItems,
  getItemById,
};
