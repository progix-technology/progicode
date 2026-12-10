import 'dotenv/config';
import mongoose from 'mongoose';

import AdminUser from '../models/AdminUser.js';
import Course from '../models/Course.js';
import Batch from '../models/Batch.js';
import Program from '../models/Program.js';
import Service from '../models/Service.js';
import Blog from '../models/Blog.js';
import Lead from '../models/Lead.js';
import SeoPage from '../models/SeoPage.js';
import SiteSetting from '../models/SiteSetting.js';
import { buildMigrationOperations } from './migration-utils.js';

const MODELS = [
  { name: 'AdminUser', model: AdminUser },
  { name: 'Course', model: Course },
  { name: 'Batch', model: Batch },
  { name: 'Program', model: Program },
  { name: 'Service', model: Service },
  { name: 'Blog', model: Blog },
  { name: 'Lead', model: Lead },
  { name: 'SeoPage', model: SeoPage },
  { name: 'SiteSetting', model: SiteSetting },
];

const sourceUri =
  (process.env.SOURCE_MONGO_URI || '').trim() ||
  (process.env.MONGO_URI?.startsWith('mongodb://127.0.0.1') ||
  process.env.MONGO_URI?.startsWith('mongodb://localhost')
    ? process.env.MONGO_URI.trim()
    : 'mongodb://127.0.0.1:27017/progix_training_cms');

const atlasUri = (process.argv[2] || process.env.ATLAS_MONGO_URI || '').trim();

if (!atlasUri || atlasUri.includes('<username>') || atlasUri.includes('<password>')) {
  console.error(
    'Missing target MongoDB Atlas URI.\nUsage: npm run migrate:atlas -- "mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/progix_training_cms?retryWrites=true&w=majority"'
  );
  process.exit(1);
}

let sourceConn;
let targetConn;

try {
  console.log('Connecting to local MongoDB:', sourceUri);
  sourceConn = await mongoose.createConnection(sourceUri).asPromise();

  console.log('Connecting to MongoDB Atlas...');
  targetConn = await mongoose.createConnection(atlasUri).asPromise();

  for (const { name, model } of MODELS) {
    const colName = model.collection.collectionName;
    const docs = await sourceConn.collection(colName).find({}).toArray();

    if (!docs.length) {
      console.log(`- ${colName}: 0 documents (skipped)`);
      continue;
    }

    const targetCol = targetConn.collection(colName);
    const ops = buildMigrationOperations(docs);

    const result = await targetCol.bulkWrite(ops, { ordered: false });
    const count = await targetCol.countDocuments();
    console.log(
      `- ${colName} (${name}): migrated ${docs.length} docs -> Atlas total: ${count} (upserted: ${result.upsertedCount}, modified: ${result.modifiedCount})`
    );
  }

  console.log('\nMigration to MongoDB Atlas completed successfully!');
} catch (err) {
  console.error('Migration failed:', err.message);
  process.exitCode = 1;
} finally {
  await Promise.all([sourceConn?.close(), targetConn?.close()]);
}
