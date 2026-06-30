import type { Request, Response } from "express";
import dotenv from "dotenv";

dotenv.config();

export const login = (req: Request, res: Response) => {
  const adminUsername = process.env.ADMIN_USERNAME;
  const adminPassword = process.env.ADMIN_PASSWORD;

  const { username, password } = req.body;

  if (username === adminUsername && password === adminPassword) {
    req.session.isLoggedIn = true;
    res.redirect("/admins/dashboard");
  } else {
    return res
      .status(401)
      .send({ status: "error", message: "Invalid username or password" });
  }
};
