import type { Request, Response } from "express";

export const createArticlePage = (req: Request, res: Response) => {
  res.render("create-article");
};
