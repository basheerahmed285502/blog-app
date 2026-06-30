import type { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs"

const __fileName = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__fileName)

export const article = (req:Request, res:Response) => {

const {id} = req.params

const file = path.join(__dirname, `../../articles/article-${id}.json`)
const content = fs.readFileSync(path.join(file), "utf-8")

const article = JSON.parse(content)

res.render("article", {
    article
})


}