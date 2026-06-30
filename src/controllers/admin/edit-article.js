import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
const __fileName = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__fileName);
export const editArticle = (req, res) => {
    const { id } = req.params;
    const { title, subtitle, authorName, authorEmail, category, tags } = req.body;
    const article = {
        id,
        title,
        subtitle,
        author: {
            name: authorName,
            email: authorEmail,
        },
        publishedDate: new Date().toISOString(),
        category,
        tags: tags ? tags.split(",").map((tag) => tag.trim()) : [],
    };
    const articlePath = path.join(__dirname, `../../articles/article-${id}.json`);
    fs.writeFileSync(articlePath, JSON.stringify(article, null, 2));
    res.redirect("/admins/dashboard");
};
