import dotenv from "dotenv";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import guestRoutes from "./routes/guest-routes.js";
import adminRoutes from "./routes/admin-routes.js";
import session from "express-session";

dotenv.config();

const sessionSecret = process.env.SESSION_SECRET!;

const app = express();
app.use(
  session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
  }),
);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", guestRoutes);
app.use("/admins", adminRoutes);

export default app;
