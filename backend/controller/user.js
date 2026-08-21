import { User } from "../models/userSchema.js";
import { ErrorHandler } from "../error/error.js";
import jwt from "jsonwebtoken";

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return next(new ErrorHandler("Please fill all required fields!", 400));
    }

    if (password.length < 6) {
      return next(
        new ErrorHandler("Password must be at least 6 characters long!", 400)
      );
    }

    const isExistingUser = await User.findOne({ email });
    if (isExistingUser) {
      return next(new ErrorHandler("Email already registered! Please log in.", 400));
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    const token = user.generateJsonWebToken();

    res.status(201).json({
      success: true,
      message: "User Registered Successfully!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const validationErrors = Object.values(error.errors).map(
        (err) => err.message
      );
      return next(new ErrorHandler(validationErrors.join(", "), 400));
    }
    return next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new ErrorHandler("Please enter email and password!", 400));
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return next(new ErrorHandler("Invalid email or password!", 401));
    }

    const isPasswordMatched = await user.comparePassword(password);
    if (!isPasswordMatched) {
      return next(new ErrorHandler("Invalid email or password!", 401));
    }

    const token = user.generateJsonWebToken();

    res.status(200).json({
      success: true,
      message: "Logged In Successfully!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new ErrorHandler("Not authorized, please login!", 401));
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET_KEY || "freshfood_jwt_secret_key_2026_super_secure"
    );

    const user = await User.findById(decoded.id);
    if (!user) {
      return next(new ErrorHandler("User not found!", 404));
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return next(new ErrorHandler("Invalid or expired token!", 401));
  }
};

export const logout = async (req, res, next) => {
  res.status(200).json({
    success: true,
    message: "Logged out successfully!",
  });
};
