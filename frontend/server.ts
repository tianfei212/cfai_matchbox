import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type Language = "en" | "zh-CN";

type RuntimeConfig = {
  lang: Language;
  dataPath: string;
  videoDir?: string;
};

type CompareJob = {
  id: string;
  createdAt: number;
  startedAt: number;
  durationMs: number;
};

const compareJobs = new Map<string, CompareJob>();

function parseArgs(argv: string[]) {
  const out: Record<string, string> = {};
  for (let i = 0; i < argv.length; i++) {
    const cur = argv[i] ?? "";
    if (!cur.startsWith("--")) continue;
    const eq = cur.indexOf("=");
    if (eq !== -1) {
      const k = cur.slice(2, eq);
      const v = cur.slice(eq + 1);
      if (k) out[k] = v;
      continue;
    }
    const k = cur.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith("--")) {
      out[k] = next;
      i++;
    } else {
      out[k] = "true";
    }
  }
  return out;
}

async function existsFile(p: string) {
  try {
    const st = await fs.stat(p);
    return st.isFile();
  } catch {
    return false;
  }
}

async function existsDir(p: string) {
  try {
    const st = await fs.stat(p);
    return st.isDirectory();
  } catch {
    return false;
  }
}

function normalizeKey(s: string) {
  return s
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9_-]/g, "");
}

async function listVideoFiles(videoDir: string) {
  const entries = await fs.readdir(videoDir).catch(() => []);
  const allowed = new Set([".mp4", ".mov", ".mkv", ".webm", ".m4v"]);
  return entries
    .filter((name) => allowed.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b));
}

function resolveVideoForVersion(videoFiles: string[], version: any) {
  const preferred = typeof version?.videoFile === "string" ? version.videoFile : "";
  if (preferred) {
    const direct = videoFiles.find((f) => f === preferred);
    if (direct) return direct;
  }

  const versionId = normalizeKey(String(version?.id ?? ""));
  const versionName = normalizeKey(String(version?.name ?? ""));
  if (!versionId && !versionName) return null;

  let best: string | null = null;
  for (const f of videoFiles) {
    const base = normalizeKey(path.parse(f).name);
    if (versionId && (base === versionId || base.startsWith(versionId) || base.includes(versionId))) {
      best = f;
      break;
    }
    if (!best && versionName && (base === versionName || base.startsWith(versionName) || base.includes(versionName))) {
      best = f;
    }
  }
  return best;
}

async function startServer() {
  const app = express();
  const args = parseArgs(process.argv.slice(2));
  const PORT = Number(args.port || process.env.PORT || 4500);

  app.use(express.json());

  const defaultDataPath = path.join(process.cwd(), "src", "data", "type.json");
  const initialDataPath = args.dataPath || args.typeJson || process.env.MATCHBOX_TYPEJSON || defaultDataPath;
  const initialVideoDir = args.videoDir || process.env.MATCHBOX_VIDEODIR;
  const initialLang = (args.lang || process.env.MATCHBOX_LANG || "en") as Language;

  const config: RuntimeConfig = {
    lang: initialLang === "zh-CN" ? "zh-CN" : "en",
    dataPath: path.isAbsolute(initialDataPath) ? initialDataPath : path.resolve(process.cwd(), initialDataPath),
    videoDir: initialVideoDir
      ? path.isAbsolute(initialVideoDir)
        ? initialVideoDir
        : path.resolve(process.cwd(), initialVideoDir)
      : undefined,
  };

  app.get("/api/videos", async (req, res) => {
    if (!config.videoDir) {
      res.json({videoDir: null, files: []});
      return;
    }
    const files = await listVideoFiles(config.videoDir);
    res.json({videoDir: config.videoDir, files});
  });

  app.get("/media/:filename", async (req, res) => {
    if (!config.videoDir) {
      res.status(404).end();
      return;
    }
    const raw = req.params.filename || "";
    const filename = decodeURIComponent(raw);
    const root = path.resolve(config.videoDir);
    const resolved = path.resolve(root, filename);
    if (!resolved.startsWith(root + path.sep)) {
      res.status(400).end();
      return;
    }
    if (!(await existsFile(resolved))) {
      res.status(404).end();
      return;
    }
    res.sendFile(resolved);
  });

  // API to get shot data
  app.get("/api/shot", async (req, res) => {
    try {
      const data = await fs.readFile(config.dataPath, "utf-8");
      const shot = JSON.parse(data);

      if (config.videoDir && Array.isArray(shot?.versions)) {
        const videoFiles = await listVideoFiles(config.videoDir);
        shot.versions = shot.versions.map((v: any) => {
          const resolved = resolveVideoForVersion(videoFiles, v);
          if (!resolved) return v;
          return {...v, videoUrl: `/media/${encodeURIComponent(resolved)}`};
        });
      }

      res.json(shot);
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
      
      const data = await fs.readFile(config.dataPath, "utf-8");
      const shot = JSON.parse(data);
      
      const versionIndex = shot.versions.findIndex((v: any) => v.id === versionId);
      if (versionIndex !== -1) {
        shot.versions[versionIndex] = { ...shot.versions[versionIndex], ...updates };
        await fs.writeFile(config.dataPath, JSON.stringify(shot, null, 2));
        console.log(`[Server] Successfully updated ${versionId} in ${config.dataPath}`);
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

  app.post("/api/compare/start", async (req, res) => {
    const durationMs = 10_000;
    const id = `job_${Date.now()}_${Math.random().toString(16).slice(2)}`;
    const now = Date.now();
    const job: CompareJob = { id, createdAt: now, startedAt: now, durationMs };
    compareJobs.set(id, job);
    res.json({ jobId: id, durationMs });
  });

  app.get("/api/compare/progress", async (req, res) => {
    const jobId = String(req.query.jobId ?? "");
    const job = compareJobs.get(jobId);
    if (!job) {
      res.status(404).json({ error: "Job not found" });
      return;
    }
    const now = Date.now();
    const elapsed = Math.max(0, now - job.startedAt);
    const progress = Math.max(0, Math.min(100, (elapsed / job.durationMs) * 100));
    const status = progress >= 100 ? "done" : "running";
    if (status === "done" && now - job.createdAt > 60_000) {
      compareJobs.delete(jobId);
    }
    res.json({ jobId, status, progress });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: { port: PORT + 1 } },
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
