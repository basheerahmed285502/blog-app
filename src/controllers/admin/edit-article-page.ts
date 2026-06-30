import type { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __fileName = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__fileName);

export const editArticlePage = (req: Request, res: Response) => {
  const { id } = req.params;

  const articlePath = path.join(__dirname, `../../articles/article-${id}.json`);

  const article = JSON.parse(fs.readFileSync(path.join(articlePath), "utf-8"));

  res.render("edit-article", {
    article,
  });
};
