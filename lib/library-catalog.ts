import { unstable_cache } from 'next/cache';
import { studyDatabase, taichungSnapshot } from './mongodb.ts';
import type { Library } from './study.ts';

export type RegionalLibrary = Library & { city: string };

type LibraryDocument = Omit<RegionalLibrary, 'id'> & { _id: string; sortOrder: number };
type DirectoryMetadata = {
  source: string;
  download: string;
  rawFile: string;
  rawCount: number;
  count: number;
  cityCounts: Record<string, number>;
  collectedAt: string;
};

const publicSnapshot = unstable_cache(taichungSnapshot, ['studygo-public-taichung-snapshot'], { revalidate: 30 });

async function readLibraries(): Promise<RegionalLibrary[]> {
  const rows = await studyDatabase().collection<LibraryDocument>('libraries').find().sort({ sortOrder: 1 }).toArray();
  if (!rows.length) throw new Error('MongoDB 尚未匯入全臺館舍名錄');
  return rows.map(({ _id, sortOrder, ...library }) => ({ ...library, id: _id }));
}

let cachedLibraries: { expiresAt: number; data: Promise<RegionalLibrary[]> } | undefined;

export function catalogLibraries() {
  // The full catalog exceeds Next's 2 MB data cache limit.
  if (!cachedLibraries || cachedLibraries.expiresAt <= Date.now()) {
    const data = readLibraries().catch((error) => {
      if (cachedLibraries?.data === data) cachedLibraries = undefined;
      throw error;
    });
    cachedLibraries = { expiresAt: Date.now() + 30_000, data };
  }
  return cachedLibraries.data;
}

export async function libraryCatalog() {
  const [libraries, snapshot] = await Promise.all([catalogLibraries(), publicSnapshot()]);
  return { libraries, snapshot };
}

export const catalogSourceMetadata = unstable_cache(async () => {
  const sources = studyDatabase().collection<{ _id: string }>('source_datasets');
  const [directory, details] = await Promise.all([
    sources.findOne<{ data: DirectoryMetadata }>({ _id: 'library-directory.json' }, { projection: {
      _id: 0, 'data.source': 1, 'data.download': 1, 'data.rawFile': 1, 'data.rawCount': 1,
      'data.count': 1, 'data.cityCounts': 1, 'data.collectedAt': 1,
    } }),
    sources.findOne<{ data: { collectedAt: string } }>({ _id: 'library-details.json' }, {
      projection: { _id: 0, 'data.collectedAt': 1 },
    }),
  ]);
  if (!directory || !details) throw new Error('MongoDB 尚未匯入全臺館舍來源資料');
  return { directory: directory.data, details: details.data };
}, ['studygo-public-catalog-source-metadata'], { revalidate: 30 });
