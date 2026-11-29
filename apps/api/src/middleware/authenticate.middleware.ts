import { Request, Response, NextFunction } from "express";
import { success } from "zod";
import { verifyAccessToken } from "../utils/jwt.js";
import User from "../models/user.model.js";

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const token = req.cookies?.workflowx_access as string | undefined;

    if (!token) {
      res.status(401).json({
        success: false,
        message: "Authetication required",
      });
      return;
    }

    const userId = verifyAccessToken(token);

    const user = await User.findById(userId).select("_id role isActive");

    if (!user || !user.isActive) {
      res.status(401).json({
        success: false,
        message: "Invalid or inactive account",
      });
      return;
    }

    req.user = {
      id: user._id.toString(),
      role: user.role,
    };
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid or expired access token",
    });
  }
}
