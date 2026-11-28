import express, { Router } from 'express';

const router:Router  = Router()

router.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "WorkFlowX AI backend is running",
    service: "API",
    timestamp: new Date().toISOString(),
  })
})

export default router