import assert from 'node:assert/strict';
import { test } from 'node:test';
import { evaluate, type Library } from '../lib/study.ts';
import { catalogDocuments, sourceDatasets } from '../scripts/catalog-data.ts';

const library: Library = {
  id: 'ncl-3aa0574ed94d0f22', name: '國資圖', district: '南區', address: '測試地址',
  types: ['公共圖書館'], sources: [], closures: [], areas: [{
    name: '自修閱覽室', kind: 'study', slots: null, access: 'card',
    walkInDates: ['2027-01-06'], equipment: {}, sources: [],
  }],
};

test('全臺匯入以臺中公共館快照取代原始名錄，保留補充館舍及例外入場規則', () => {
  const rows = catalogDocuments([library, { ...library, id: 'other', types: ['大學圖書館'] }]);
  const local = rows.filter(row => row.city === '臺中市');
  assert.deepEqual(local.map(row => row._id), [library.id]);
  assert(rows.some(row => row.name === '北港鎮立圖書館學習中心'));
  assert.equal(new Set(rows.map(row => row.city)).size, 22);
  assert(rows.every((row, i) => row.sortOrder === i));
  const area = local[0].areas[0];
  assert.match(area.visit!.entry, /08:30/);
  const result = evaluate(library, area, { date: '2027-01-06', start: 600, duration: 60, kind: 'study', required: [] });
  assert.match(result.area!.visit!.entry, /免借閱證/);
  assert.throws(() => catalogDocuments([]), /沒有公共圖書館/);
  assert.throws(() => catalogDocuments([library, library]), /重複/);
});

test('來源文件按檔名唯一識別，包含名錄所指的原始檔及各館詳細資料', () => {
  const docs = sourceDatasets();
  const sources = new Map(docs.map(doc => [doc._id, doc.data]));
  assert.equal(sources.size, docs.length);
  const directory = sources.get('library-directory.json') as { rawFile: string };
  assert(sources.has(directory.rawFile));
  assert(sources.has('library-details.json'));
});
