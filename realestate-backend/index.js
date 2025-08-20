import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import userRouter from "./routes/user.route.js";
import authRouter from "./routes/auth.route.js";
import { errorMiddleware } from "./middleware/errorMiddleware.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());


app.use("/api/user", userRouter);
app.use("/api/auth", authRouter);
app.use(errorMiddleware);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("connect to DB"))
  .catch((err) => console.log(err));

app.listen(PORT, () => console.log(`service running on port ${PORT}`));
