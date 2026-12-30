import { validationResult } from "express-validator";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

export const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    const { name, email, password, currency } = req.body;
    if (await User.findOne({ email })) return res.status(400).json({ message: "User already exists with this email" });
    const user = await User.create({ name, email, password, currency: currency || "USD" });
    res.status(201).json({ _id: user._id, name: user.name, email: user.email, currency: user.currency, token: generateToken(user._id) });
  } catch (err) { next(err); }
};

export const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      return res.json({ _id: user._id, name: user.name, email: user.email, currency: user.currency, token: generateToken(user._id) });
    }
    res.status(401).json({ message: "Invalid email or password" });
  } catch (err) { next(err); }
};

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) { next(err); }
};

export const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.currency = req.body.currency || user.currency;
    if (req.body.password) user.password = req.body.password;
    const updated = await user.save();
    res.json({ _id: updated._id, name: updated.name, email: updated.email, currency: updated.currency, token: generateToken(updated._id) });
  } catch (err) { next(err); }
};
