import type { MongoClient } from 'mongodb';
import { saveTaichungSnapshot, snapshots } from '../lib/mongodb.ts';
import type { Snapshot } from '../lib/study.ts';
import { catalogDocuments, sourceDatasets } from './catalog-data.ts';

export async function publishCatalog(client: MongoClient, next?: Snapshot) {
  const db = client.db('studygo_dev');
  const libraries = db.collection<ReturnType<typeof catalogDocuments>[number]>('libraries');
  const sources = db.collection<ReturnType<typeof sourceDatasets>[number]>('source_datasets');
  const datasets = sourceDatasets();
  await libraries.createIndex({ city: 1, district: 1 });
  await libraries.createIndex({ sortOrder: 1 });
  return client.withSession(session => session.withTransaction(async () => {
    const cities = snapshots(client);
    const fieldChanges = next ? await saveTaichungSnapshot(cities, next, session) : 0;
    const snapshot = next ?? await cities.findOne({ _id: 'taichung' }, { session });
    if (!snapshot) throw new Error('找不到臺中快照，請先執行 npm run import:taichung');
    const documents = catalogDocuments(snapshot.libraries);
    await sources.bulkWrite(datasets.map(replacement => ({
      replaceOne: { filter: { _id: replacement._id }, replacement, upsert: true },
    })), { session });
    const result = await libraries.bulkWrite(documents.map(replacement => ({
      replaceOne: { filter: { _id: replacement._id }, replacement, upsert: true },
    })), { session });
    const removed = await libraries.deleteMany({
      sortOrder: { $exists: true }, _id: { $nin: documents.map(doc => doc._id) },
    }, { session });
    return { fieldChanges, catalogSize: documents.length, sources: datasets.length,
      inserted: result.upsertedCount, updated: result.modifiedCount, removed: removed.deletedCount };
  }));
}
