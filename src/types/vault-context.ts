export interface VaultContext {
  folders: string[];
  tags: string[];
  noteTitles: string[];
  // Optional human-readable hints per folder (e.g. from _hub.md). Used by
  // engines to disambiguate similarly-named groups; not required for validation.
  folderDescriptions?: Record<string, string>;
}
