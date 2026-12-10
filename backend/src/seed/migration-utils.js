export function buildMigrationOperations(docs) {
  return docs.map((doc) => ({
    replaceOne: {
      filter: { _id: doc._id },
      replacement: doc,
      upsert: true,
    },
  }));
}

export function migrationSummary(collection, sourceCount, result, targetCount) {
  return {
    collection,
    sourceCount,
    targetCount,
    upserted: result.upsertedCount,
    modified: result.modifiedCount,
  };
}
