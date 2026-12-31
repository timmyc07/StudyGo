import { readFileSync } from 'node:fs';
import directory from '../public/datasets/library-directory.json' with { type: 'json' };
import details from '../public/datasets/library-details.json' with { type: 'json' };
import { withAnnouncedLibraries, withLibraryDetail, withTaichungDirectoryDetails, type LibraryDetail } from '../lib/library-details.ts';
import { pilotVisit } from '../lib/taichung-visits.ts';
import { isPublicLibrary, type Library } from '../lib/study.ts';

export function sourceDatasets() {
  const paths = [
    'public/datasets/library-directory.json', 'public/datasets/library-details.json',
    'public/datasets/' + directory.rawFile, 'scripts/library-fax-supplements.json',
    'lib/chiayi-county-calendar-2026.json', 'lib/new-taipei-calendar-2027.json',
    'lib/yilan-calendar-2026.json', 'lib/yunlin-calendar-2026.json',
    'lib/kaohsiung-study-rooms.json', 'lib/ncl-study-rooms.json',
  ];
  return paths.map(path => ({
    _id: path.split('/').pop()!, path,
    data: JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8')) as object,
  }));
}

export function catalogDocuments(snapshotLibraries: Library[]) {
  const national = withAnnouncedLibraries(directory.libraries.map(library =>
    withLibraryDetail(library, (details.libraries as Record<string, LibraryDetail>)[library.id])));
  const taichung = national.filter(library => library.city === '臺中市');
  const local = snapshotLibraries.filter(isPublicLibrary);
  if (!local.length) throw new Error('臺中快照沒有公共圖書館，已停止匯入');
  const libraries = [
    ...national.filter(library => library.city !== '臺中市'),
    ...local.map(library => ({ ...withTaichungDirectoryDetails(library, taichung), city: '臺中市' })),
  ];
  if (new Set(libraries.map(library => library.city)).size !== 22 ||
      new Set(libraries.map(library => library.id)).size !== libraries.length ||
      libraries.some(library => !library.id || !library.name || !library.city)) {
    throw new Error('全臺名錄縣市不完整、館舍 ID 重複或缺少必要欄位');
  }
  return libraries.map(({ id, city, name, district, areas, ...rest }, sortOrder) => ({
    _id: id, city, district, name, sortOrder, ...rest,
    areas: areas.map(area => {
      const visit = pilotVisit(id, area);
      if (!visit) return area;
      const walkInEntry = area.walkInDates?.length ? pilotVisit(id, { ...area, access: 'walk-in' })?.entry : undefined;
      return { ...area, visit, walkInEntry };
    }),
  }));
}
