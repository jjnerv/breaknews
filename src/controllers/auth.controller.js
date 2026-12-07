import bcryptjs from "bcryptjs";
import { loginService, generateToken } from "../services/auth.service.js";

const login = async (req, res) => {
    const { email, password } = req.body ?? {};

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({ message: "Authentication is not configured" });
    }

    try {
        const user = await loginService(email);
        
        if (!user) {
            return res.status(404).json({ message: "User or password not found" });
        }

        const passwordIsValid = bcryptjs.compareSync(password, user.password);

        console.log("user: ", user)

        if(!passwordIsValid) {
            return res.status(404).send({ message: "User or Password not found"});
        }

        const token = generateToken(user.id);
        return res.status(200).json({ token });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export { login };
