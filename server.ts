import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { handleProjectStateRequest } from "./src/server/projectStateService";

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 8888);

  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.all("/api/project-state", async (req, res) => {
    const result = await handleProjectStateRequest({
      method: req.method,
      headers: req.headers,
      body: req.body,
    });

    res.status(result.status).json(result.json);
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
