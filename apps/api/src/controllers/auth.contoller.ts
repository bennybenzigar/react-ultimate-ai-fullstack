import { Request, Response, NextFunction, CookieOptions } from "express";
import User from "../models/user.model.js";
import { registerSchema, loginSchema } from "../Validators/auth.validator.js";

import {
  registerUser,
  authenticateUser,
  saveRefreshSession,
  rotateRefreshSession,
  revokeRefreshSession,
} from "../services/auth.service.js";

import {
  createAccessToken,
  createRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt.js";


const isProduction = process.env.NODE_ENV === "production";

const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: "lax",
  path: "/",
};

const ACCESS_COOKIE_MAX_AGE = 15 * 60 * 1000;
const REFRESH_COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

function setAuthCookies(
  res: Response,
  accessToken: string,
  refreshToken: string,
) {
  res.cookie("workflowx_access", accessToken, {
    ...cookieOptions,
    maxAge: ACCESS_COOKIE_MAX_AGE,
  });

  res.cookie("workflowx_refresh", refreshToken, {
    ...cookieOptions,
    maxAge: REFRESH_COOKIE_MAX_AGE,
  });
}

function clearAuthCookies(res: Response): void {
  res.clearCookie("workflowx_access", cookieOptions);
  res.clearCookie("workflowx_refresh", cookieOptions);
}

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  );
}

// register
export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  // validate incomming rewuest body

  const validation = registerSchema.safeParse(req.body);
  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });

    return;
  }

  try {
    const user = await registerUser(validation.data);
    res.status(201).json({
      success: true,
      message: "Account created sucessfully",
      data: {
        user,
      },
    });
  } catch (error) {
    // mongodb duplicate email error
    if (isDuplicateKeyError(error)) {
      res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
      return;
    }
    next(error);
  }
}

// login

export async function login(req: Request, res: Response, next: NextFunction) {
  const validation = loginSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });

    return;
  }

  try {
    const { email, password } = validation.data;

    const user = await authenticateUser(email, password);

    if (!user) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });

      return;
    }

    const accessToken = createAccessToken(user.id);
    const refreshToken = createAccessToken(user.id);

    await saveRefreshSession(user.id, refreshToken);

    setAuthCookies(res, accessToken, refreshToken);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: { user },
    });
  } catch (error) {
    next(error);
  }
}

// refresh access token

export async function refresh(req: Request, res: Response, next: NextFunction) {
  const oldRefreshToken = req.cookies?.workflowx_refresh as string | undefined;

  if (!oldRefreshToken) {
    clearAuthCookies(res);

    res.status(401).json({
      success: false,
      message: "Refresh token is missing",
    });
    return;
  }

  try {
    const userId = verifyRefreshToken(oldRefreshToken);
    const user = await User.findById(userId);
    if (!user || !user.isActive) {
      clearAuthCookies(res);

      res.status(401).json({
        success: false,
        message: "Account is unavailable",
      });

      return;
    }
    const newAccessToken = createAccessToken(userId);
    const newRefreshToken = createRefreshToken(userId);

    const rotated = await rotateRefreshSession(
      userId,
      oldRefreshToken,
      newRefreshToken,
    );

    if (!rotated) {
      clearAuthCookies(res);
      res.status(401).json({
        success: false,
        message: "Refresh session is invalid or expired",
      });

      return;
    }

    setAuthCookies(res, newAccessToken, newRefreshToken);
    res.status(200).json({
      success: true,
      message: "session refreshed successfully",
    });
  } catch (error) {
    clearAuthCookies(res);

    if (error instanceof Error && error.message.includes("JWT_")) {
      res.status(500).json({
        success: false,
        message: "Authentication configuration error",
      });
      return;
    }

    if (
      error instanceof Error &&
      (error.name === "TokenExpiredError" ||
        error.name === "JsonWebTokenError" ||
        error.name === "NotBeforeError")
    ) {
      res.status(401).json({
        success: false,
        message: "Refresh token is invalid or expired",
      });
      return;
    }
    next(error);
  }
}

// current user

export async function me(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    const user = await User.findById(req.user.id);

    if (!user || !user.isActive) {
      res.status(401).json({
        success: false,
        message: "Account is unavailable",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id.toSting(),
          name: user.name,
          email: user.email,
          role: user.role,
          isEmailVerified: user.isEmailVerified,
          createdAt: user.createdAt,
        },
      },
    });
  } catch (error) {
    next(error);
  }
}

// logout

export async function logout(req: Request, res: Response, next: NextFunction) {
  try {
    const refreshToken = req.cookies?.workflowx_refresh as string | undefined;

    if (refreshToken) {
      await revokeRefreshSession(refreshToken);
    }

    clearAuthCookies(res);

    res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    next(error);
  }
}
