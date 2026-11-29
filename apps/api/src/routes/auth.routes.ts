import { Router } from "express";
import rateLimit from "express-rate-limit";
import { login, logout, me, refresh, register } from "../controllers/auth.contoller.js";
import { authenticate } from "../middleware/authenticate.middleware.js";

import cookieParser from "cookie-parser";
const router: Router = Router();

const registrationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too mant registration attempts please try again later",
  },
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});

const refreshLimitter= rateLimit({
windowMs:15*60*1000,
limit:30,
 standardHeaders: true,
  legacyHeaders: false,
})

// post
// arguments path ,middleware,controller)
router.post("/register", registrationLimiter, register);

router.post('/login',loginLimiter,login );
router.post('/refresh', refreshLimitter, refresh);
router.post('/me', authenticate, me);
router.post('/logout',logout)

export default router;
