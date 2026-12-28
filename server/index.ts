import express from "express";
import fs from "fs";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { sendContactEmail } from "./contactMail";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  app.use(express.json({ limit: "1mb" }));

  app.post("/api/contact", async (req, res) => {
    const result = await sendContactEmail(req.body ?? {});
    if (result.ok) {
      res.status(200).json({ ok: true });
    } else {
      res.status(result.status).json({ ok: false, error: result.error });
    }
  });

  // Serve static files from dist/public in production
  // Bundled (dist/index.js) serves dist/public; running from source serves ../dist/public
  const bundledPath = path.resolve(__dirname, "public");
  const staticPath = fs.existsSync(bundledPath)
    ? bundledPath
    : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
