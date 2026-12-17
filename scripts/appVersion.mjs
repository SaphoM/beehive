// Single source of truth for the app version: package.json's "version",
// set by hand using Semantic Versioning (MAJOR.MINOR.PATCH):
//
//   MAJOR  breaking change: database overhaul, redesigned UI/UX flow, or an
//          API change that breaks older installed apps
//   MINOR  new backward-compatible feature (feature/* branches)
//   PATCH  backward-compatible bug fix or urgent patch (fix/*, hotfix/*)
//
// Bump it by editing "version" in package.json and the two matching
// "version" fields for "beehive" at the top of package-lock.json.
// Tags (v<version>) are created at release time, not by the bump.
//
// Read from the committed file, never from git, so every build environment
// (Render's shallow clone included) reports the same number. Installed
// desktop apps update through electron-updater, which compares these as
// semver, so the version must only ever go up.
//
// Consumed in two places, both reading from HERE so web and desktop agree:
//   • vite.config.ts   — injects VITE_APP_VERSION / VITE_APP_SHA into the
//                         web build (shown in the footer).
//   • package.json's electron:build:* scripts — pass the value to
//     electron-builder via `-c.extraMetadata.version=$(node scripts/appVersion.mjs)`.
//
// Run directly (`node scripts/appVersion.mjs`) it prints just the version.
import { execSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))

export function getAppVersion() {
  return JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8')).version
}

export function getAppSha() {
  try {
    return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || 'dev'
  } catch {
    return 'dev'
  }
}

// CLI entry — print just the version (used by the electron:build:* scripts).
// Compare decoded filesystem paths, not raw URLs: this project's path
// contains a space ("X SPARK"), which is %20-encoded in import.meta.url but
// literal in process.argv[1], so a raw string compare never matches.
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.stdout.write(getAppVersion())
}
