import fs from 'node:fs';
import path from 'node:path';

function slugFromFilename(filename) {
  return filename
    .replace(/\.html$/i, '')
    .replace(/-share$/i, '')
    .trim();
}

/**
 * Scans `public/clients/<client-slug>/` at build time and returns discovered
 * client folders along with all standalone `.html` boards inside each folder.
 *
 * Supports both:
 * - Single or multiple flat `.html` files in `public/clients/<client-slug>/`
 * - Per-design subfolders `public/clients/<client-slug>/<design-slug>/*.html`
 *   (recommended when a client has multiple boards so camera state stays isolated per board)
 */
export function scanClientDesignFolders() {
  const clientsDir = path.resolve(process.cwd(), 'public', 'clients');
  if (!fs.existsSync(clientsDir)) {
    return [];
  }

  const clientEntries = fs.readdirSync(clientsDir, { withFileTypes: true });
  const results = [];

  for (const entry of clientEntries) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) {
      continue;
    }

    const clientSlug = entry.name;
    const clientFolder = path.join(clientsDir, clientSlug);
    const children = fs.readdirSync(clientFolder, { withFileTypes: true });
    const boards = [];

    for (const child of children) {
      if (child.name.startsWith('.')) continue;

      if (child.isFile() && child.name.endsWith('.html')) {
        boards.push({
          designSlug: slugFromFilename(child.name),
          relativePath: child.name,
        });
      } else if (child.isDirectory()) {
        const designFolder = path.join(clientFolder, child.name);
        const htmlFiles = fs
          .readdirSync(designFolder)
          .filter((file) => file.endsWith('.html'))
          .sort();

        if (htmlFiles.length === 0) continue;

        const chosenFile = htmlFiles.includes('board.html')
          ? 'board.html'
          : htmlFiles.includes('designs-board.html')
            ? 'designs-board.html'
            : htmlFiles[0];

        boards.push({
          designSlug: child.name,
          relativePath: `${child.name}/${chosenFile}`,
        });
      }
    }

    if (boards.length > 0) {
      boards.sort((a, b) => a.designSlug.localeCompare(b.designSlug));
      results.push({ slug: clientSlug, boards });
    }
  }

  return results.sort((a, b) => a.slug.localeCompare(b.slug));
}
