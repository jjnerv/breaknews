import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middlewares.js";
import { 
    create, 
    findAll, 
    topNews, 
    findById, 
    searchByTitle, 
    byUser, 
    updateUser, 
    deleteUser,
    likeNews,
    commentsNews,
    deleteCommentsNews
} from "../controllers/news.controller.js";

const router = Router();

router.post("/", authMiddleware, create);
router.get("/", authMiddleware, findAll);
router.get("/top", topNews);
router.get("/search", searchByTitle);
router.get("/byUser", authMiddleware, byUser);

router.get("/:id", authMiddleware, findById); 
router.patch("/:id", authMiddleware, updateUser);
router.delete("/:id", authMiddleware, deleteUser);
router.patch("/like/:id", authMiddleware, likeNews);
router.patch("/comment/:id", authMiddleware, commentsNews);
router.patch("/comment/:idNews/:idComment", authMiddleware, deleteCommentsNews);
 
export default router;