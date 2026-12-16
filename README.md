<p align="center">
  <a href="https://farlook.dev"><img src="https://raw.githubusercontent.com/farlookhq/farlook-codex/main/banner.png" width="100%" alt="Farlook"></a>
</p>

<h1 align="center">Farlook for Codex</h1>

<p align="center">Bring current API references and version checks into your coding session with the Farlook web skill.</p>

<p align="center">
  <img alt="Farlook: Plugin" src="https://img.shields.io/badge/Farlook-Plugin-315bff?style=flat-square&amp;labelColor=101830">
  <img alt="Requires: Codex CLI" src="https://img.shields.io/badge/Requires-Codex%20CLI-273663?style=flat-square&amp;labelColor=101830">
  <a href="https://farlook.dev/dashboard/keys"><img alt="Get an API key" src="https://img.shields.io/badge/Get_an_API_key-315bff?style=flat-square"></a>
</p>

<p align="center"><a href="#install">Install</a> &nbsp;·&nbsp; <a href="#try-it">Example</a> &nbsp;·&nbsp; <a href="#web-tools">Tools</a> &nbsp;·&nbsp; <a href="https://farlook.dev/docs">API docs</a> &nbsp;·&nbsp; <a href="https://github.com/farlookhq/farlook-codex/issues">Issues</a></p>

---

## Install

Create a [workspace key](https://farlook.dev/dashboard/keys) with `usage`, `search` and `extract` access.
Set it in the environment that launches Codex. For a Bash session:

```bash
read -rsp "Farlook API key: " FARLOOK_API_KEY
export FARLOOK_API_KEY
```

```bash
codex plugin marketplace add farlookhq/farlook-codex
codex plugin add farlook@farlook-tools
codex mcp list
```

Look for `farlook` with bearer authentication. Start a new Codex session in
the same shell and ask for the [Farlook web skill](farlook/skills/web/SKILL.md).

> [!TIP]
> Ask “How many Farlook credits do I have left?” to check your connection without spending credits.

## Try it

```text
Use the Farlook web skill to check whether Path.walk works on Python 3.11. Cite the version note.
```

Look for Python 3.12 as the first supported version in the [pathlib reference](https://docs.python.org/3/library/pathlib.html#pathlib.Path.walk).

## Web tools

The plugin connects to `https://farlook.dev/v1/mcp` over Streamable HTTP.
Farlook hosts the server. Only tools allowed by your workspace key appear.

| Tool | Use it to | Key scope |
| :--- | :--- | :--- |
| `search` | Find ranked sources and excerpts | `search` |
| `extract` | Read one public page as Markdown, HTML or text | `extract` |
| `batch_extract` | Read a list of known URLs | `extract` |
| `map` | Discover URLs on a site | `map` |
| `crawl` | Collect a bounded set of pages | `crawl` |
| `research` | Generate a report with citations | `research` |
| `job_status` | Retrieve background results | `jobs` |
| `usage` | Check remaining credits | `usage` |

Batch extraction, mapping, crawling and research return a job ID. Save it and
use `job_status` to resume. [Standard API pricing](https://farlook.dev/pricing) applies.

<details>
<summary><strong>Connection and privacy</strong></summary>

- **401:** Check that Codex inherited `FARLOOK_API_KEY` and that the key is active.
- **Missing tool:** Compare your key scopes with the table above, then reconnect.
- **Duplicate tools:** Remove any redundant manual Farlook MCP connection.
- **Data:** Tool arguments, including search queries and URLs, are sent to Farlook.
  Keep secrets out of prompts, URLs and committed configuration.

</details>

---

**More from Farlook** &nbsp; [OpenCode](https://github.com/farlookhq/farlook-opencode) · [Claude Code](https://github.com/farlookhq/farlook-claude-code) · [SDKs](https://farlook.dev/docs/sdks)
