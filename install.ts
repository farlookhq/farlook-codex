#!/usr/bin/env bun

function codex(...args: string[]) {
  const cli = Bun.which("codex")
  if (!cli) {
    console.error("Install the Codex CLI first.")
    process.exit(1)
  }
  const result = Bun.spawnSync([cli, "plugin", ...args], {stdio: ["inherit", "inherit", "inherit"]})
  if (!result.success) process.exit(result.exitCode || 1)
}

const guest = process.argv.includes("--guest")
codex("marketplace", "add", "farlookhq/farlook-codex")
codex("add", guest ? "farlook-guest@farlook-tools" : "farlook@farlook-tools")
