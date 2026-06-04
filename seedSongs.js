const { getCollection, connectToDatabase, getDatabaseName } = require('./db');
const { seedDemoSongs } = require('./seed-data');

seedDemoSongs({
  connectToDatabase,
  getCollection,
  getDatabaseName
})
  .then((result) => {
    console.log(
      `Seeded ${result.totalCustomSongs} demo songs into ${result.database}.user_states for profile "${result.profileId}" (${result.addedCount} new songs added this run).`
    );
  })
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Failed to seed songs:', error);
    process.exit(1);
  });
