import express from "express";
import { userRoute ,updateUser,deleteUser} from "../controllers/user.controller.js";
import {verifyUser} from "../utils/authMiddleware.js";

const router = express.Router();

router.get("/login", userRoute);
router.post("/update/:id", verifyUser, updateUser);
router.delete("/delete/:id",verifyUser, deleteUser)

export default router;
