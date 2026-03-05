


import jwt from "jsonwebtoken";
import User from "../models/userModel.js";



export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "Unauthorized: No token" });

  const token = authHeader.split(" ")[1];
  if (!token)
    return res.status(401).json({ message: "Unauthorized: Invalid token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized: Token invalid" });
  }
};


export const isAdmin = async (req, res, next) => {
  try {
    if (req.user && req.user.role === "admin") {
      return next();
    }

    return res.status(403).json({
      message: "Sizga ruxsat yo‘q"
    });

  } catch (err) {
    return res.status(500).json({
      message: "Server xatosi"
    });
  }
};





