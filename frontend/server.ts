import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const dataPath = path.join(process.cwd(), "src", "data", "type.json");

  // API to get shot data
  app.get("/api/shot", async (req, res) => {
    try {
      const data = await fs.readFile(dataPath, "utf-8");
      res.json(JSON.parse(data));
    } catch (error) {
      res.status(500).json({ error: "Failed to read data" });
    }
  });

  // API to update version data (timeList)
  app.put("/api/version/:versionId", async (req, res) => {
    try {
      const { versionId } = req.params;
      const updates = req.body;
      console.log(`[Server] Received update request for version: ${versionId}`, updates);
      
      const data = await fs.readFile(dataPath, "utf-8");
      const shot = JSON.parse(data);
      
      const versionIndex = shot.versions.findIndex((v: any) => v.id === versionId);
      if (versionIndex !== -1) {
        shot.versions[versionIndex] = { ...shot.versions[versionIndex], ...updates };
        await fs.writeFile(dataPath, JSON.stringify(shot, null, 2));
        console.log(`[Server] Successfully updated ${versionId} in ${dataPath}`);
        res.json({ success: true, version: shot.versions[versionIndex] });
      } else {
        console.warn(`[Server] Version ${versionId} not found in versions array`);
        res.status(404).json({ error: "Version not found" });
      }
    } catch (error) {
      console.error("[Server] Error during PUT:", error);
      res.status(500).json({ error: "Failed to update data" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
