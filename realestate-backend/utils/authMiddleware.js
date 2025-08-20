import { errorHandlers } from './errorHandler.js'
import jwt from "jsonwebtoken";

export const verifyUser = (req, res, next) => {
  console.log(req.cookies)
  const token = req.cookies .access_token;

  if (!token) {
    return errorHandlers(401, "Unauthorized user !");
  }

  jwt.verify(token, process.env.jwt_secret, (err, user) => {
    if (err) return errorHandlers(403, "Forbidden");

        req.user = user;
    next();
  });
};
