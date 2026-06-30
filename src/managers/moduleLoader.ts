import fs from 'node:fs';
import path from 'node:path';

function isLoadableFile(fileName: string): boolean {
  return /\.(js|cjs|mjs|ts)$/.test(fileName) && !fileName.endsWith('.d.ts');
}

export function loadModulesRecursively(directory: string): string[] {
  const loaded: string[] = [];
  if (!fs.existsSync(directory)) return loaded;

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const resolved = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      loaded.push(...loadModulesRecursively(resolved));
      continue;
    }

    if (entry.isFile() && isLoadableFile(entry.name)) {
      // eslint-disable-next-line @typescript-eslint/no-var-requires, global-require
      require(resolved);
      loaded.push(resolved);
    }
  }

  return loaded;
}