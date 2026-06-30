import { Router } from "express";
import { loginPage } from "../controllers/admin/login-page.js";
import { login } from "../controllers/admin/login.js";
import { logout } from "../controllers/admin/logout.js";
import { dashboard } from "../controllers/admin/dashboard.js";
import { auth } from "../middleware/auth.js";
import { createArticlePage } from "../controllers/admin/create-article-page.js";
import { createArticle } from "../controllers/admin/create-article.js";
import { editArticlePage } from "../controllers/admin/edit-article-page.js";
import { editArticle } from "../controllers/admin/edit-article.js";
import { deleteArticle } from "../controllers/admin/delete-article.js";

const router = Router();

router.get("/login", loginPage);
router.post("/login", login);
router.get("/logout", logout);
router.get("/dashboard", auth, dashboard);
router.get("/articles", auth, createArticlePage);
router.post("/articles", auth, createArticle);
router.get("/articles/:id", auth, editArticlePage);
router.post("/articles/:id", auth, editArticle);
router.post("/articles/:id/delete", auth, deleteArticle);

export default router;
