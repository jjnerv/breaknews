import User from "../models/User.js";

const createUserService = async (body) => {
    return await User.create(body);
}

const getAllUsersService = async () => {
    return await User.find();
}

const getUserByIdService = (id) => {
    return User.findById(id);
}

const updateUserService = async (id, body) => {
    return await User.findByIdAndUpdate(id, body, { new: true });
}

export { createUserService, getAllUsersService, getUserByIdService, updateUserService };
