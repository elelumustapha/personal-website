// Copies the pinned Decap CMS files next to the admin page, so nothing loads from another site.
import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
const from = 'node_modules/decap-cms/dist', to = 'public/admin/cms';
rmSync(to, { recursive: true, force: true });
mkdirSync(to, { recursive: true });
for (const f of readdirSync(from)) {
  if (/(^|\.)decap-cms\.js$/.test(f)) cpSync(`${from}/${f}`, `${to}/${f}`);
}
