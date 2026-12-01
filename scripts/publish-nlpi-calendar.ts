import assert from 'node:assert/strict';
import { mongoClient, snapshots } from '../lib/mongodb.ts';
import { diffAuditFields } from '../lib/field-audit.ts';
import { libraryCalendar } from '../lib/library-calendars.ts';

if (process.env.RENDER === 'true') {
  const client = mongoClient();
  try {
    const collection = snapshots(client);
    const current = await collection.findOne({ _id: 'taichung' });
    assert(current);
    const ids = ['ncl-3aa0574ed94d0f22', 'ncl-1ba74ad50e9db0a9'];
    const targets = current.libraries.filter(({ id }) => ids.includes(id));
    assert.equal(targets.length, 2);
    const calendar = libraryCalendar({ ...targets[0], id: 'plis-3832d23bbe5146a74169' })!;
    const url = calendar.closures[0].url;
    const libraries = current.libraries.map((library) => ids.includes(library.id) ? {
      ...library,
      calendarYears: [...new Set([...(library.calendarYears ?? []), 2027])],
      closures: [...library.closures.filter((closure) => !(closure.url === url && closure.from.startsWith('2027-'))), ...calendar.closures],
      checkDates: [...new Set([...(library.checkDates ?? []), ...calendar.checkDates!])],
      sources: [...new Set([...library.sources, url])],
    } : library);
    const fieldReviews = (current.fieldReviews ?? []).map((review) =>
      ids.includes(review.libraryId) && review.field === 'calendar2027' ? {
        ...review, value: '已收錄年度休館表', checkedOn: '2026-12-02',
        note: '國資圖公布 2027 年度休館表，2 月 9、10 日開館時間為 09:00–17:00。', sources: [url],
      } : review);
    const changes = diffAuditFields(current.libraries, libraries, current.fieldReviews, fieldReviews);
    if (changes.length) {
      assert(changes.every((change) => ids.includes(change.libraryId) && change.field === 'calendar2027'));
      const importedAt = new Date().toISOString();
      const fieldHistory = [{ importedAt, changes }, ...(current.fieldHistory ?? [])].slice(0, 20);
      const result = await collection.updateOne({ _id: 'taichung', importedAt: current.importedAt },
        { $set: { libraries, importedAt, fieldReviews, fieldHistory } });
      assert.equal(result.modifiedCount, 1);
    }
  } finally {
    await client.close();
  }
}
