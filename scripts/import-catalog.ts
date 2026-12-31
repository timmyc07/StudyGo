import { mongoClient } from '../lib/mongodb.ts';
import { publishCatalog } from './publish-catalog.ts';

const client = mongoClient();
try {
  console.log(await publishCatalog(client));
} finally {
  await client.close();
}
