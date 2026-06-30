import type { Request, Response } from "express";

export const loginPage = (req:Request, res:Response) => {

    res.render("login")
}