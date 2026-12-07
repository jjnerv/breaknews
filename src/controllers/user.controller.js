import { createUserService, getAllUsersService, getUserByIdService, updateUserService } from "../services/user.service.js";

const createUsers = async (req, res) => {
    try {
    const { name, username, email, password, avatar, background } = req.body;

    if(!name || !username || !email || !password || !avatar || !background) {
        return res.status(400).json({ message: "Request body is empty" });
    }

    const user = await createUserService(req.body);

    if(!user) {
        return res.status(500).json({ message: "User creation failed" });
    }

    res.status(201).json({ 
        message: "User created successfully",
        user: {
            id: user._id,
            name,
            username,
            email,
            avatar,
            background,
        },
    });
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ message: "User creation failed" });
    }
};

const getAllUsers = async (req, res) => {
    try {
    const users = await getAllUsersService(req.body);

    if(!users) {
        return res.status(500).json({ message: "Failed to retrieve users" });
    }

    res.status(200).json({
        message: "Users retrieved successfully",
        users,
    });
    } catch (error) {
        console.error("Error retrieving users:", error);
        res.status(500).json({ message: "Failed to retrieve users" });
    }
};

const getUserById = async (req, res) => {
    try {
    const { id } = req.params;

    if(!id) {
        return res.status(400).json({ message: "User ID is required" });
    }

    const user = await getUserByIdService(id);

    console.log("User:", user, req, res);

    if(!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
        message: "User retrieved successfully",
        user,
    });
    } catch (error) {
        console.error("Error retrieving user:", error);
        res.status(500).json({ message: "Failed to retrieve user" });
    }
};

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, username, email, password, avatar, background } = req.body;

        if(!id) {
            return res.status(400).json({ message: "User ID is required" });
        }

        const updatedUser = await updateUserService(id, req.body);

        if(!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message: "User updated successfully",
            user: updatedUser,
        });
    } catch (error) {
        res.status(500).json({ message: "Failed to update user" });
    }
};


export { createUsers, getAllUsers, getUserById, updateUser };
