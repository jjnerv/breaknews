import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { getUserByIdService } from "../services/user.service.js";

dotenv.config();

const authMiddleware = async (req, res, next) => {
  try {
    const { authorization } = req.headers;

    if (!authorization) {
      return res.status(401).send({ message: "Token ausente" });
    }

    const [schema, token] = authorization.split(" ");

    if (schema !== "Bearer" || !token) {
      return res.status(401).send({ message: "Formato de token inválido" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await getUserByIdService(decoded.id);

    if (!user?.id) {
      return res.status(401).send({ message: "Token inválido" });
    }

    req.userId = user._id;
    return next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).send({ message: "Token inválido" });
    }

    return res.status(500).send({ message: error.message });
  }
};

export { authMiddleware };