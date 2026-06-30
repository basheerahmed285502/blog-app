import { Router } from "express";
import { homePage } from "../controllers/guest/home.js";
import { article } from "../controllers/guest/article.js";

const router = Router();

router.get("/", homePage);
router.get("/articles/:id", article);

export default router;
