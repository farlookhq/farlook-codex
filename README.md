<p align="center">
  <a href="https://farlook.dev"><img src="banner.png" width="100%" alt="Farlook for Codex"></a>
</p>

<p align="center">Bring current API references and version checks into your coding session with the Farlook web skill.</p>

<p align="center">
  <strong>Codex CLI</strong> &nbsp;·&nbsp; <a href="#install">Install</a> &nbsp;·&nbsp; <a href="#try-it">Example</a> &nbsp;·&nbsp; <a href="#web-tools">Tools</a> &nbsp;·&nbsp; <a href="https://farlook.dev/docs">API docs</a> &nbsp;·&nbsp; <a href="https://github.com/farlookhq/farlook-codex/issues">Issues</a>
</p>

## Install

```bash
codex plugin marketplace add farlookhq/farlook-codex
codex plugin add farlook@farlook-tools
```

Run `codex mcp login farlook` if prompted to authenticate. Check `codex mcp list`,
then start a new session and ask for the [Farlook web skill](farlook/skills/web/SKILL.md).

For guest access use `codex plugin add farlook-guest@farlook-tools` as the second command.
Keep only one Farlook plugin enabled.

## Connect your workspace

Sign in through your browser and approve a workspace for 30 days as an owner or admin.
Revoke access under [API keys](https://farlook.dev/dashboard/keys).
Guest mode allows five searches and five Markdown previews per IP per rolling 24 hours.
For manual API keys, see [direct MCP](https://farlook.dev/mcp).

> [!TIP]
> Ask “How many Farlook credits do I have left?” to check your connection without spending credits.

## Try it

```text
Use the Farlook web skill to check whether Path.walk works on Python 3.11. Cite the version note.
```

Look for Python 3.12 as the first supported version in the [pathlib reference](https://docs.python.org/3/library/pathlib.html#pathlib.Path.walk).

## Farlook Data

Select the Data permission you need during workspace sign-in, such as `social`.
Ask for the [Data skill](farlook/skills/data/SKILL.md): “List the categories I can
use and show the inputs and price for twitter.search.” Catalog reads are free.
Calling a method can spend credits per page. Guest mode has no Data access.

## Compare two dates

```text
Use the Farlook rewind skill to compare https://www.php.net/ on 2026-12-01 and 2026-12-24. Quote the release link and cite both captures.
```

The [Rewind skill](farlook/skills/rewind/SKILL.md) requires workspace `extract` access.
A comparison costs two credits. Dates are cutoffs at 00:00 UTC. Check the actual capture times.

## Web tools

Workspace sign-in uses `https://farlook.dev/v1/mcp/oauth` over Streamable HTTP.
Guest access uses `https://farlook.dev/v1/mcp` without credentials.
Only tools allowed by the granted permissions appear.

| Tool | Use it to | Scope |
| :--- | :--- | :--- |
| `search` | Find ranked sources and excerpts | `search` |
| `extract` | Read one public page as Markdown, HTML or text | `extract` |
| `rewind` | Read a capture, list dates or compare two archived versions | `extract` |
| `contents` | Retrieve up to 10 archived URLs with `snapshotAsOf` | `extract` |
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

- **401:** Sign in again through Codex, or check your key if using manual authentication.
- **Missing tool:** Compare your granted scopes with the table above, then reconnect.
- **Duplicate tools:** Remove any redundant manual Farlook MCP connection.
- **Data:** Tool arguments, including search queries and URLs, are sent to Farlook.
  Keep secrets out of prompts, URLs and committed configuration.

</details>

**More from Farlook** &nbsp; [OpenCode](https://github.com/farlookhq/farlook-opencode) · [Claude Code](https://github.com/farlookhq/farlook-claude-code) · [SDKs](https://farlook.dev/docs/sdks)
