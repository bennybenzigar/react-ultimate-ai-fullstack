
import dns from "node:dns"

// Use the working ISP DNS server before connecting to MongoDB.
dns.setServers(["8.8.8.8"])
// (103.170.55.30/32
import "dotenv/config"

import app from "./app.js"
import { connectDatabase } from "./config/database.js"

const PORT = Number(process.env.PORT) || 5000

async function startServer() {
  try {
    console.log("DNS Servers:", dns.getServers())

    await connectDatabase()

    app.listen(PORT, () => {
      console.log("--------------------------------")
      console.log("WorkFlowX AI Backend Started")
      console.log(`Server: http://localhost:${PORT}`)
      console.log(`Health: http://localhost:${PORT}/api/health`)
      console.log(`Projects: http://localhost:${PORT}/api/projects`)
      console.log("--------------------------------")
    })
  } catch (error) {
    console.error("Unable to start WorkFlowX AI API:", error)
    process.exit(1)
  }
}

void startServer()
