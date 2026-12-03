# Agent tooling and MCP policy

> What the agent may reach in this repository.

## Consent
Personal repository. Formal consent record: not recorded.

## Active MCP servers (`.mcp.json`)
| Server | Purpose | Data it can reach | Scope |
|--------|---------|-------------------|-------|
| context7 | library docs | library names and queries only | read |
| serena | code navigation and editing | this repo, locally | read/write |

GitHub work uses the `gh` CLI.

## Forbidden here
- Production systems and credentials (rule C5)
- Shared service accounts
- Secrets inline; use `${ENV_VAR}` only
