import moongose from "mongoose";
import { getUserByIdService } from "../services/user.service.js";

const validId = (req, res, next) => {
    const id = req.params.id;

    if(!moongose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid user ID" });
    }

    next();
}

const validUser = async (req, res, next) => {
    const id = req.params.id;

    const user = await getUserByIdService(id);

    if(!user) {
        return res.status(404).json({ message: "User not found" });
    }

    next();
}

export { validId, validUser };