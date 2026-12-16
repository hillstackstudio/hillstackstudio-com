export interface ScannedBoardFile {
  designSlug: string;
  relativePath: string;
}

export interface ScannedClientFolder {
  slug: string;
  boards: ScannedBoardFile[];
}

export function scanClientDesignFolders(): ScannedClientFolder[];
