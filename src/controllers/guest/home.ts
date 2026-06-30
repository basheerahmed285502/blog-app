import type { Request, Response } from "express";
import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const homePage = (req: Request, res: Response) => {
  const articlesDir = path.join(__dirname, "../../articles");
  const files = fs.readdirSync(articlesDir);

  const articles = files.map((file) => {
    const content = fs.readFileSync(path.join(articlesDir, file), "utf-8");
    return JSON.parse(content);
  });

  res.render("home", { articles });
};
