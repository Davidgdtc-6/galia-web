#!/usr/bin/env node
/**
 * GALIA · Auto-commit + push
 *
 * Vigila la carpeta del proyecto y, tras unos segundos sin cambios,
 * crea un commit con todo lo modificado y lo sube a GitHub (`main`).
 * GitHub Actions compila y publica el sitio en GitHub Pages.
 */
import { watch } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DEBOUNCE_MS = 8000;
const IGNORED = /(^|\/)(\.git|node_modules|dist)(\/|$)|(^|\/)\.DS_Store$/;

const log = (message) =>
  console.log(`[${new Date().toISOString()}] ${message}`);

const stamp = () =>
  new Date().toLocaleString("es-EC", { dateStyle: "short", timeStyle: "short" });

function git(args) {
  return execFileSync("git", args, {
    cwd: repo,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

let timer = null;
let syncing = false;
let pendingReason = "actualización";

function schedule(reason) {
  pendingReason = reason;
  if (timer) clearTimeout(timer);
  timer = setTimeout(sync, DEBOUNCE_MS);
}

function sync() {
  timer = null;
  if (syncing) {
    schedule(pendingReason);
    return;
  }

  syncing = true;
  try {
    git(["add", "-A"]);
    const pending = git(["status", "--porcelain"]);
    if (!pending) return;

    git(["commit", "-m", `auto: ${pendingReason} · ${stamp()}`]);
    log(`Commit creado (${pendingReason}).`);

    try {
      git(["pull", "--rebase", "--autostash", "origin", "main"]);
    } catch (error) {
      log(`Pull falló: ${(error.stderr || error.message).toString().trim()}`);
      try {
        git(["rebase", "--abort"]);
      } catch {
        /* no había rebase en curso */
      }
    }

    git(["push", "origin", "HEAD:main"]);
    log("Push a main completado.");

    try {
      execFileSync(process.execPath, [path.join(repo, "scripts/deploy.mjs")], {
        cwd: repo,
        stdio: "inherit",
      });
      log("Sitio publicado. GitHub Pages se actualizará en unos segundos.");
    } catch (error) {
      log(`Publicación falló: ${(error.message || "").toString().trim()}`);
    }
  } catch (error) {
    log(`ERROR: ${(error.stderr || error.message || "").toString().trim()}`);
  } finally {
    syncing = false;
  }
}

log(`Vigilando cambios en ${repo}`);
const watcher = watch(repo, { recursive: true }, (_event, filename) => {
  if (!filename) return;
  const relative = String(filename).split(path.sep).join("/");
  if (IGNORED.test(relative)) return;
  schedule(`cambios en ${relative}`);
});

const shutdown = () => {
  watcher.close();
  process.exit(0);
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
