import express , { response, type Express }  from "express";
import cors from "cors";
import helmet  from "helmet";
import healthRoutes from "./routes/health.routes.js";
import projectRoutes from "./routes/project.routes.js";
import { success } from "zod";
import { errorHandler } from "./middleware/error.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
const app:Express =express()

// security headers

app.use(helmet())

// allow fontend requests
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header (e.g. Postman)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS blocked for origin: ${origin}`));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// parse incomming josn
app.use(express.json({limit:"1mb"}))

app.use(cookieParser())

// Api routes
app.use("/api/health", healthRoutes)

app.use('/api/projects', projectRoutes)

app.use("/api/auth", authRoutes)
// Root endponts
app.get("/", (_req, res)=>{
    res.json({
        success:true,
        message:'Welcome to workflowx ai api',
        version:'1.0.0'
    })
})

// Unknown API routes


app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  })
})

// Error handler must be registered last
app.use(errorHandler)

export default app