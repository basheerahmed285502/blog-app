import type { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __fileName = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__fileName);

export const deleteArticle = (req: Request, res: Response) => {
  const { id } = req.params;

  const articlePath = path.join(__dirname, `../../articles/article-${id}.json`);

  if (fs.existsSync(articlePath)) {
    fs.unlinkSync(articlePath);
  }

  res.redirect("/admins/dashboard");
};
