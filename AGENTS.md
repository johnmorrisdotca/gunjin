# Agents: gunjin

- **Ports.** Only 8525 to 8549 (this repo's block): 8525 demo and dev server, 8526 browser tests, 8527 pictures, 8528 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
