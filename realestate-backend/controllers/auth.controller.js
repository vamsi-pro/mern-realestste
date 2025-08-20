import User from "../models/userModel.js";
import { errorHandlers } from "../utils/errorHandler.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const authController = async (req, res, next) => {
  const { username, email, password } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 16);
  const user = new User({ username, email, password: hashedPassword });
  try {
    await user.save();
    res.status(204).json({ message: "User created successfully" });
  } catch (err) {
    next(err);
  }
};

export const loginController = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    const validUser = await User.findOne({ email });
    if (!validUser) return next(errorHandlers(404, "user not found"));
    const validPassword = bcrypt.compareSync(password, validUser.password);
    if (!validPassword) return next(errorHandlers(404, "invalid credentials"));

    const token = jwt.sign({ id: validUser._id }, process.env.jwt_secret);
    console.log(validUser);
    const { password: pass, ...rest } = validUser._doc;
    res
      .cookie("access_token", token, { httpOnly: true })
      .status(200)
      .json(rest);
  } catch (err) {
    next(err);
  }
};

export const oAuthController = async (req, res, next) => {
  const { name, email, photoUrl } = req.body;
  console.log(name, email, photoUrl);
  try {
    const validUser = await User.findOne({ email });
    console.log(validUser)
    if (validUser) {
      const token = jwt.sign({ id: validUser._id }, process.env.jwt_secret);
      const { password: pass, ...rest } = validUser._doc;
      res
        .cookie("access_token", token, { httpOnly: true })
        .status(200)
        .json(rest);
    } else {
      const generatedPassword = Math.random().toString(36);
      const hashPassword = bcrypt.hashSync(generatedPassword, 16);
      const newUser = new User({
        username:
          name.split(" ").join("").toLowerCase() +
          Math.random().toString(4).slice(-8),
        email,
        password: hashPassword,
        avatar: photoUrl,
      });
      await newUser.save();
      const token = jwt.sign({ id: validUser._id }, process.env.jwt_secret);
      const { password: pass, ...rest } = validUser._doc;
      res
        .cookie("access_token", token, { httpOnly: true })
        .status(200)
        .json(rest);
    }
  } catch (err) {
    next(err);
  }
};
