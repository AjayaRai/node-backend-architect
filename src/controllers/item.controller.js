const itemService = require("../services/item.service");
const httpStatus = require("../constants/httpStatus");

const getItems = async (req, res) => {
  const items = await itemService.getAllItems();

  res.status(httpStatus.OK).json({
    success: true,
    data: items,
  });
};

const getItemById = async (req, res) => {
  const itemId = Number(req.params.id);
  const item = await itemService.getItemById(itemId);

  res.status(httpStatus.OK).json({
    success: true,
    data: item,
  });
};

module.exports = {
  getItems,
  getItemById,
};
