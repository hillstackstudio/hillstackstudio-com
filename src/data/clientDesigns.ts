import { scanClientDesignFolders } from './discoverClients.mjs';

export interface ClientDesignConfig {
  /** Human-readable client name shown in breadcrumbs and page title. */
  name: string;
  /** Optional ordering of design folder/file slugs (boards are labeled Concept 1, Concept 2, ... in this order). */
  designOrder?: string[];
}

export interface ClientBoardEntry {
  /** Query-param identifier for deep-linking (e.g. "1", "2", ...). */
  slug: string;
  /** Client-facing label shown in the switcher and feedback subject (e.g. "Concept 1", "Concept 2", ...). */
  label: string;
  src: string;
}

export interface ClientDesignEntry {
  slug: string;
  name: string;
  boards: ClientBoardEntry[];
}

/**
 * Optional slug-to-name and board-order configuration for unlisted client design review boards.
 *
 * Adding a new client or board:
 * 1. Drop a standalone `.html` board into `public/clients/<client-slug>-<random-suffix>/`
 *    (or `public/clients/<client-slug>-<random-suffix>/<design-slug>/board.html` when a client has multiple boards)
 *    so the unlisted URL is not guessable.
 * 2. Boards are automatically labeled "Concept 1", "Concept 2", "Concept 3", ... in order.
 * 3. Add an entry here to map the unguessable slug to the clean client display name (and optionally pin board order).
 */
export const CLIENT_DESIGNS: Record<string, ClientDesignConfig> = {
  'level-up-studio-6a1a879c': {
    name: 'Level Up Studio',
    designOrder: ['calcaire-editorial', 'solene-atelier'],
  },
};

function formatSlugToName(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Discovers all client design boards under `public/clients/<client-slug>/` at build time
 * so Astro can statically generate `/clients/<client-slug>/designs` routes.
 */
export function discoverClientDesigns(): ClientDesignEntry[] {
  const folders = scanClientDesignFolders();
  const results: ClientDesignEntry[] = [];

  for (const { slug, boards: scannedBoards } of folders) {
    const config = CLIENT_DESIGNS[slug];
    const configuredOrder = config?.designOrder ?? [];

    const ordered = [...scannedBoards].sort((a, b) => {
      const idxA = configuredOrder.indexOf(a.designSlug);
      const idxB = configuredOrder.indexOf(b.designSlug);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.designSlug.localeCompare(b.designSlug);
    });

    const boards: ClientBoardEntry[] = ordered.map((board, index) => ({
      slug: String(index + 1),
      label: `Concept ${index + 1}`,
      src: `/clients/${slug}/${board.relativePath}`,
    }));

    if (boards.length === 0) {
      continue;
    }

    results.push({
      slug,
      name: config?.name ?? formatSlugToName(slug),
      boards,
    });
  }

  return results;
}
