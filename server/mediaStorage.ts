import fs from 'fs';
import path from 'path';
import { MediaLibraryItem } from '../src/types';

const DATA_DIR = path.resolve(process.cwd(), 'data');
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const MEDIA_LIBRARY_FILE = path.join(DATA_DIR, 'media_library.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

export const ALLOWED_VIDEO_MIME_TYPES = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'video/ogg',
  'video/x-m4v',
]);

export const MAX_IMAGE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB
export const MAX_VIDEO_SIZE_BYTES = 150 * 1024 * 1024; // 150 MB

export function getMediaLibrary(): MediaLibraryItem[] {
  try {
    if (fs.existsSync(MEDIA_LIBRARY_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(MEDIA_LIBRARY_FILE, 'utf-8'));
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.error('Error reading media_library.json:', err);
  }
  return [];
}

function saveMediaLibrary(items: MediaLibraryItem[]): void {
  try {
    fs.writeFileSync(MEDIA_LIBRARY_FILE, JSON.stringify(items, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving media_library.json:', err);
  }
}

export function addMediaItem(item: MediaLibraryItem): MediaLibraryItem {
  const items = getMediaLibrary();
  items.unshift(item);
  saveMediaLibrary(items);
  return item;
}

export function updateMediaMeta(
  id: string,
  updates: Partial<Pick<MediaLibraryItem, 'altText' | 'caption' | 'articleId'>>
): MediaLibraryItem | null {
  const items = getMediaLibrary();
  const idx = items.findIndex(m => m.id === id);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...updates };
  saveMediaLibrary(items);
  return items[idx];
}

export function associateMediaWithArticle(mediaIds: string[], articleId: string): void {
  if (!Array.isArray(mediaIds) || mediaIds.length === 0 || !articleId) return;
  const items = getMediaLibrary();
  let changed = false;
  for (let i = 0; i < items.length; i++) {
    if (mediaIds.includes(items[i].id) && items[i].articleId !== articleId) {
      items[i] = { ...items[i], articleId };
      changed = true;
    }
  }
  if (changed) {
    saveMediaLibrary(items);
  }
}

export function deleteMediaItem(id: string): boolean {
  const items = getMediaLibrary();
  const target = items.find(m => m.id === id);
  if (!target) return false;

  // Safely delete disk file inside UPLOADS_DIR
  if (target.filename) {
    const safeFilename = path.basename(target.filename);
    const fullPath = path.join(UPLOADS_DIR, safeFilename);
    if (fullPath.startsWith(UPLOADS_DIR) && fs.existsSync(fullPath)) {
      try {
        fs.unlinkSync(fullPath);
      } catch (err) {
        console.error('Failed to remove uploaded file from disk:', err);
      }
    }
  }

  saveMediaLibrary(items.filter(m => m.id !== id));
  return true;
}
