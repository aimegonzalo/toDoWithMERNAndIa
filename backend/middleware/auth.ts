import User from "../models/User.ts";
import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authorization token required" });
  }

  const token = authorization.slice("Bearer ".length).trim();

  if (!token) {
    return res.status(401).json({ message: "Authorization token required" });
  }

  try {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      return res.status(500).json({ message: "Server configuration error" });
    }

    const decoded = jwt.verify(token, secret);

    if (typeof decoded === "string" || typeof decoded.id !== "string") {
      return res.status(401).json({ message: "Invalid token" });
    }
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = {
      id: user.id,
      username: user.username,
      email: user.email,
    };

    return next();
  } catch (err) {
    if (err instanceof Error) {
      console.error("Token verification failed:", err.message);
    } else {
      console.error("Token verification failed:", err);
    }
    return res.status(401).json({ message: "not authorized, topken failed" });
  }
};
