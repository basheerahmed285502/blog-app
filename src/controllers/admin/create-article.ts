import type { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __fileName = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__fileName);

export const createArticle = (req: Request, res: Response) => {
  const { title, subtitle, authorName, authorEmail, category, tags } = req.body;

  const id = Date.now().toString();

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
    tags: tags ? tags.split(",").map((tag: string) => tag.trim()) : [],
  };

  const articlePath = path.join(__dirname, `../../articles/article-${id}.json`);

  fs.writeFileSync(articlePath, JSON.stringify(article, null, 2));

  return res.redirect("/admins/dashboard");
};
