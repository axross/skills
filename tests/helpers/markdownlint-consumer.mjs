import { readFile } from "node:fs/promises";

import { repoPath } from "./run.mjs";

/** npm ci caches tarballs without registry metadata. Reuse only the public runtime graph to install offline. */
export async function lockedRuntimePackages(dependencies) {
  const lock = JSON.parse(await readFile(repoPath("package-lock.json"), "utf8"));
  const packages = {};
  const pending = Object.keys(dependencies).map((name) => `node_modules/${name}`);
  while (pending.length) {
    const path = pending.pop();
    if (packages[path]) continue;
    const entry = { ...lock.packages[path] };
    if (!entry.resolved?.startsWith("https://registry.npmjs.org/")) {
      throw new Error(`Expected a locked registry package for ${path}`);
    }
    delete entry.dev;
    packages[path] = entry;
    for (const name of Object.keys(entry.dependencies ?? {})) {
      const nested = `${path}/node_modules/${name}`;
      pending.push(lock.packages[nested] ? nested : `node_modules/${name}`);
    }
  }
  return packages;
}
