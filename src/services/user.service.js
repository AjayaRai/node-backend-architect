const userRepository = require("../repositories/user.repository");
const ApiError = require("../utils/ApiError");
const httpStatus = require("../constants/httpStatus");

const getAllUsers = async () => {
  return userRepository.findAll();
};

const getUserById = async (id) => {
  const user = await userRepository.findById(id);

  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, "User not found");
  }

  return user;
};

const createUser = async (payload) => {
  const { name, email } = payload;

  if (!name || !email) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Name and email are required");
  }

  return userRepository.create({ name, email });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
};
