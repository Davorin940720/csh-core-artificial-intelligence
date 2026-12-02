# Artificial Intelligence 3.0.1 — hardening preview

Source: uploaded 3.0.0. Domain and route names retained. Not production-certified.

## Changes
- Private data directory `.artificial_intelligence` under HA config; existing `www/Artificial Intelegence` moved on startup, not copied. Startup stops on collision. Back up first, outside www. Existing direct static URLs to data will break; frontend not supplied or tested. Rotate previously exposed credentials and sessions as appropriate.
- New JSON writes use mode 0600; private root mode 0700. Existing signup setting retained; new installs default closed. First AI account requires HA administrator bearer token on signup.
- Privileged filesystem, shell, Python, agent registration/relay, mail, service calls, MCP management/calls, approval and selected configuration endpoints require admin. Existing non-admin workflows may break. MCP server POST requires HA admin.
- Access matching is case sensitive and rejects explicit parent traversal; empty write allowlist stays empty. Removed default permission to write integration data. Existing configured allowlists are not rewritten.
- Login throttling uses request.remote rather than trusting raw forwarded header; signup attempts counted. Generic error response avoids leaking exception details.
- Machine-agent update checks PID 1 before systemd branch; original Termux fallback retained. Shell timeout waits for killed process (descendants not guaranteed terminated).
- Removed compiled caches. No dependency version changes.

## Remaining security risks / blockers
Internal relay still grants admin and is transmitted to registered agents; isolate trusted agents, do not expose them publicly. Admin shell and Python execution are inherently unrestricted and run as HA OS user (often root in proot). Model-origin header is caller controlled, not a security boundary. Admin users can bypass model approvals; approval binding to exact payload and caller is not implemented. Filesystem symlink races, SSRF in outbound requests, credential storage, shared project permissions, camera privacy, service-level permissions, dependency CVEs, and resource limits require further review. Do not expose this preview to the public internet. Existing public data may have been cached or copied; migration cannot undo prior exposure. Legacy data outside www is copied by original migration logic. No frontend files were supplied.

## Validation
Python 3.13.5: five standalone tests pass (account bootstrap/login/logout, file modes, migration, collision, syntax and JSON). 36 Python files compile. 83 route declarations inventoried. Tests bypass integration __init__ because Home Assistant is not installed in this environment. No actual HA startup, Android/ARM, provider, MCP, DVR, SMTP, SMB or agent integration testing. Termux compatibility is a source-level assessment only. Exact HA/Python version and dependencies must be checked on target.

## Installation (staging only)
Run inside Debian, with HA stopped using your existing process manager. Set CFG to your actual configuration directory (example /root/.homeassistant). Keep backups outside www. Extract archive to a temporary directory, not directly over existing files.

```sh
CFG=/root/.homeassistant
STAGE=$(mktemp -d)
unzip /path/to/artificial_intelligence-3.0.1.zip -d "$STAGE"
BACKUP="$HOME/ai-backup-$(date +%Y%m%d-%H%M%S)"
mkdir -m 700 "$BACKUP"
cp -a "$CFG/custom_components/artificial_intelligence" "$BACKUP/"
if [ -d "$CFG/www/Artificial Intelegence" ]; then cp -a "$CFG/www/Artificial Intelegence" "$BACKUP/legacy-data"; fi
if [ -d "$CFG/.artificial_intelligence" ]; then cp -a "$CFG/.artificial_intelligence" "$BACKUP/private-data"; fi
mv "$CFG/custom_components/artificial_intelligence" "$BACKUP/original-component"
cp -a "$STAGE/artificial_intelligence" "$CFG/custom_components/"
python -m compileall -q "$CFG/custom_components/artificial_intelligence"
hass --script check_config -c "$CFG"
```
Use HA's own virtual environment for the final commands. Restart via your existing launcher only after check succeeds. Verify logs, login, chat, Assist, AI Task, MCP, cameras and frontend. For rollback stop HA, restore original component and data from backup; do not restore sensitive data to a publicly accessible www path without blocking access. Original 3.0.0 expects that path, so rollback requires isolation. No automatic restart performed.
