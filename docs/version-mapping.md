# BeeHive version mapping: old count-based releases to SemVer

**Status: adopted on 2026-12-17.** Each old release has a SemVer tag on the same
commit, and the next release is 1.10.0.

Before 1.0.409, BeeHive's version was `1.0.<commit count>`. This table gives each
old GitHub release the number it would have had under Semantic Versioning, so the
history reads as MAJOR.MINOR.PATCH.

## Rules used

- The old tags, GitHub releases and download links stay as they are. The SemVer
  numbers are **extra tags on the same commits**.
- Releases are ordered by commit history, not by tag number. `v1.0.287` sits on
  the very first commit (21 June), which comes before `v1.0.0` (5 July).
- `v1.0.0` keeps 1.0.0 as the first launch. The initial-setup commit before it
  becomes **0.1.0**, the pre-launch version.
- After that, compared with the previous release:
  - any new feature (`feat`) → **MINOR** (`1.x.0`)
  - only fixes → **PATCH** (`1.x.y`)
  - no release here had a breaking change marked (`!:` or `BREAKING`), so there
    are no MAJOR bumps. See the open question below.
- The "chore: bump version" and "publish feed" commits in each release are
  bookkeeping and don't affect the number.

## Mapping

| Old tag | Commit | New SemVer | Bump | What decided it |
|---|---|---|---|---|
| v1.0.287 | `fe69a41` | **0.1.0** | pre-launch | Initial LiveKit + Supabase setup (single commit) |
| v1.0.0 | `5d336b7` | **1.0.0** | first launch | 140 commits: 60 features, 62 fixes |
| v1.0.318 | `73c2bdd` | **1.1.0** | MINOR | 202 commits: 48 features (incl. presenter dock overhaul), 70 fixes |
| v1.0.320 | `7213394` | **1.2.0** | MINOR | Auto-close expired scheduled meetings; desktop session kept alive |
| v1.0.371 | `c9ed1ca` | **1.3.0** | MINOR | Notetaker auto-join via link, Fathom link in invite |
| v1.0.373 | `5099ea4` | **1.4.0** | MINOR | Prompt to add Fathom notetaker after joining |
| v1.0.376 | `81c920a` | **1.4.1** | PATCH | Updater fallback when install does nothing |
| v1.0.380 | `0ac2a35` | **1.5.0** | MINOR | "NT" avatar for AI notetakers; web sessions end on tab close |
| v1.0.382 | `6246fef` | **1.5.1** | PATCH | Notetaker link opens a proper window |
| v1.0.386 | `88f16f5` | **1.5.2** | PATCH | Notetaker window opens hidden |
| v1.0.388 | `030afa7` | **1.6.0** | MINOR | Notetaker leaves when its owner does |
| v1.0.391 | `3898b4c` | **1.6.1** | PATCH | Clean disconnect on leave |
| v1.0.394 | `8dc5188` | **1.6.2** | PATCH | Updater fallback script retries |
| v1.0.397 | `d5da2c1` | **1.7.0** | MINOR | Remote control (request / allow / deny / revoke, remote cursor) |
| v1.0.400 | `4be0d10` | **1.7.1** | PATCH | Remote control only offered when sharing a window |
| v1.0.401 | `860cded` | **1.7.2** | PATCH | Update card buttons clickable |
| v1.0.402 | `9a2ee7e` | **1.7.3** | PATCH | Blank window on Start Meet |
| v1.0.403 | `fb39855` | **1.8.0** | MINOR | Notetaker runs as a quiet background screen in the browser |
| v1.0.404 | `c9a56a9` | **1.8.1** | PATCH | Host avatar no longer stamped on the notetaker |
| v1.0.405 | `aee4ae3` | **1.8.2** | PATCH | Notetaker tab opens in the background |
| v1.0.406 | `eb21e3f` | **1.8.3** | PATCH | Notetaker runs in a hidden iframe |
| v1.0.407 | `b066588` | **1.9.0** | MINOR | Fathom notetaker auto-records; recordings shown in-room |
| *(1.0.408 / 1.0.409, never released)* | — | **1.10.0** | MINOR | Linux builds; mic, permission and screen-share fixes |

## What adopting it means

- **Next release is 1.10.0, not 1.0.409.** `package.json` (and the two
  `beehive` version fields in `package-lock.json`) say `1.10.0`.
- **Auto-update keeps working.** Versions are compared MAJOR, then MINOR, then
  PATCH, so 1.10.0 counts as newer than the 1.0.407 that people have installed.
- **Installed apps keep their old label.** An app built as 1.0.407 keeps saying
  1.0.407 until it updates. This table is how to read those numbers.
- 21 SemVer tags (`v0.1.0`, then `v1.1.0` … `v1.9.0`; `v1.0.0` already
  existed on the right commit) sit alongside the old ones. They don't change any
  release, download link or update feed.

## Decided

**v1.0.318 stays 1.1.0, not 2.0.0.** It's the biggest release (202 commits,
including a presenter dock overhaul), but it didn't break older app versions or
redesign a whole flow, so it counts as MINOR. Decided 2026-12-17.
