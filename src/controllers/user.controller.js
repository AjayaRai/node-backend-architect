const userService = require("../services/user.service");
const httpStatus = require("../constants/httpStatus");

const getUsers = async (req, res) => {
  const users = await userService.getAllUsers();

  res.status(httpStatus.OK).json({
    success: true,
    data: users,
  });
};

const getUserById = async (req, res) => {
  const userId = Number(req.params.id);
  const user = await userService.getUserById(userId);

  res.status(httpStatus.OK).json({
    success: true,
    data: user,
  });
};

const createUser = async (req, res) => {
  const newUser = await userService.createUser(req.body);

  res.status(httpStatus.CREATED).json({
    success: true,
    data: newUser,
  });
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
};
