#!/usr/bin/env node
/**
 * GALIA · Publicación en GitHub Pages
 *
 * Compila el sitio y sube `dist/` a la rama `gh-pages`.
 * GitHub Pages sirve esa rama en https://davidgdtc-6.github.io/galia-web/
 */
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const git = (args, cwd = repo) =>
  execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();

console.log("Compilando el sitio…");
execFileSync(
  process.execPath,
  [path.join(repo, "node_modules/vite/bin/vite.js"), "build"],
  { cwd: repo, stdio: "inherit" }
);

const remote = git(["remote", "get-url", "origin"]);
const staging = mkdtempSync(path.join(tmpdir(), "galia-deploy-"));

try {
  cpSync(path.join(repo, "dist"), staging, { recursive: true });

  git(["init", "-q", "-b", "gh-pages"], staging);
  git(["add", "-A"], staging);
  git(
    [
      "-c",
      "user.name=Davidgdtc-6",
      "-c",
      "user.email=209972792+Davidgdtc-6@users.noreply.github.com",
      "commit",
      "-q",
      "-m",
      `deploy ${new Date().toISOString()}`,
    ],
    staging
  );
  git(["push", "-f", remote, "gh-pages"], staging);
  console.log("Sitio publicado en la rama gh-pages.");
} finally {
  rmSync(staging, { recursive: true, force: true });
}
