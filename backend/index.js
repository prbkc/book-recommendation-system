import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./src/config/db.js";
import booksRoutes from "./src/routes/books.router.js";
import authRoutes from "./src/routes/auth.route.js";
import cookieParser from "cookie-parser";
import ratingRoutes from "./src/routes/ratings.route.js";
import path from "path";

dotenv.config();
const app = express();
const port = 3000;
const __dirname = path.resolve();

if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173",
      credentials: true,
    })
  );
}

app.use(cookieParser());
app.use(express.json());

app.use("/api/books", booksRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/ratings", ratingRoutes);
// app.use("api/ratings", ratingRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  // The asterisk must follow a named parameter inside the curly braces
  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

app.listen(port, () => {
  connectDB();
  console.log(`Server running at http://localhost:${port}`);
});
