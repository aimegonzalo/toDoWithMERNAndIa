import express from "express";
import User from "../models/User";
import { protect } from "../middleware/auth";
import jwt from "jsonwebtoken";

const router = express.Router();
//Register
router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
  try {
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User Already exist" });
    }

    const user = await User.create({ username, email, password });
    const token = generateToken(user.id);
    res
      .status(200)
      .json({ id: user.id, username: user.username, email: user.email, token });
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});

//Log in
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: "invalid credentials" });
    }
    const token = generateToken(user.id);
    res
      .status(200)
      .json({ id: user.id, username: user.username, email: user.email, token });
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});

//Me
router.get("/me", protect, async (req, res) => {
  res.status(200).json(req.user);
});

//Generate jwt token
const generateToken = (id: string) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign({ id }, secret, { expiresIn: "30d" });
};
export default router;
