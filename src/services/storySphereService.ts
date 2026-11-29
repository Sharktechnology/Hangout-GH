import { StorySphereCollection } from '../types';
import { STORYSPHERE_COLLECTIONS } from '../data/storySphereData';

const STORAGE_KEY = 'hangout_storysphere_collections_v1';

export function getStorySphereCollections(): StorySphereCollection[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fall back to built-in collections
  }
  return STORYSPHERE_COLLECTIONS;
}

export function saveStorySphereCollections(collections: StorySphereCollection[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(collections));
  } catch (err) {
    console.error('Failed to save StorySphere collections to local storage', err);
  }
}

export function getStorySphereBySlug(slug: string): StorySphereCollection | undefined {
  const all = getStorySphereCollections();
  return all.find(c => c.slug === slug);
}

export function saveStorySphereCollection(updated: StorySphereCollection): void {
  const all = getStorySphereCollections();
  const existingIdx = all.findIndex(c => c.id === updated.id || c.slug === updated.slug);
  let updatedList: StorySphereCollection[];

  if (existingIdx >= 0) {
    updatedList = [...all];
    updatedList[existingIdx] = {
      ...updated,
      updatedAt: new Date().toISOString()
    };
  } else {
    updatedList = [
      {
        ...updated,
        publishedAt: updated.publishedAt || new Date().toISOString()
      },
      ...all
    ];
  }
  saveStorySphereCollections(updatedList);
}

export function deleteStorySphereCollection(id: string): void {
  const all = getStorySphereCollections();
  const filtered = all.filter(c => c.id !== id);
  saveStorySphereCollections(filtered);
}

export function getStorySphereRegions(): string[] {
  const all = getStorySphereCollections();
  const regions = new Set<string>();
  all.forEach(c => {
    if (c.geographicContext?.region) {
      regions.add(c.geographicContext.region);
    }
  });
  return Array.from(regions);
}

export function getStorySphereCountries(): string[] {
  const all = getStorySphereCollections();
  const countries = new Set<string>();
  all.forEach(c => {
    if (c.geographicContext?.country) {
      countries.add(c.geographicContext.country);
    }
  });
  return Array.from(countries);
}

export function getRelatedStorySpheres(currentSlug: string, count: number = 2): StorySphereCollection[] {
  const all = getStorySphereCollections();
  const current = all.find(c => c.slug === currentSlug);
  if (!current) return all.filter(c => c.slug !== currentSlug).slice(0, count);

  // Score related collections by shared category, tags, and geographic location
  return all
    .filter(c => c.slug !== currentSlug)
    .map(c => {
      let score = 0;
      if (c.primaryCategory === current.primaryCategory) score += 4;
      if (c.geographicContext.region && c.geographicContext.region === current.geographicContext.region) score += 3;
      if (c.geographicContext.country === current.geographicContext.country) score += 2;
      const sharedTags = c.tags.filter(t => current.tags.includes(t)).length;
      score += sharedTags * 2;
      return { collection: c, score };
    })
    .sort((a, b) => b.score - a.score)
    .map(item => item.collection)
    .slice(0, count);
}
