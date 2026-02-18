import express from "express";
import postRoutes from "./modules/post/post.controller";

const app = express();

app.use(express.json());
app.use("/posts", postRoutes);

export default app;
