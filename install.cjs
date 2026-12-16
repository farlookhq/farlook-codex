#!/usr/bin/env node
const { spawnSync } = require("node:child_process")

function codex(...args) {
  const result = spawnSync("codex", ["plugin", ...args], {
    stdio: "inherit",
    shell: process.platform === "win32",
  })
  if (result.error) {
    console.error(result.error.code === "ENOENT" ? "Install the Codex CLI first." : result.error.message)
  }
  if (result.status !== 0) process.exit(result.status ?? 1)
}

codex("marketplace", "add", "farlookhq/farlook-codex")
codex("add", "farlook@farlook-tools")
