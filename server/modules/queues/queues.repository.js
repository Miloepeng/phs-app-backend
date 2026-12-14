function createQueuesRepository({ getDb }) {
  async function getCollection(collection) {
    const db = await getDb();
    return db.collection(collection);
  }

  async function findQueueEntries() {
    const queue = await getCollection('queue');
    return queue.find({}).toArray();
  }

  async function insertStationQueue(stationName) {
    const queue = await getCollection('queue');
    return queue.insertOne({ stationName, queueItems: [], lastRemoved: null });
  }

  async function deleteStationQueue(stationName) {
    const queue = await getCollection('queue');
    return queue.deleteOne({ stationName });
  }

  async function addQueueItems(stationName, queueItems) {
    const queue = await getCollection('queue');
    return queue.findOneAndUpdate(
      { stationName },
      { $push: { queueItems: { $each: queueItems } } },
      { upsert: true, returnDocument: 'after' },
    );
  }

  async function findStationQueue(stationName) {
    const queue = await getCollection('queue');
    return queue.findOne({ stationName });
  }

  async function updateStationQueue(stationName, update) {
    const queue = await getCollection('queue');
    return queue.findOneAndUpdate(
      { stationName },
      update,
      { returnDocument: 'after' },
    );
  }

  async function removeQueueItems(stationName, queueItems, lastRemoved) {
    const queue = await getCollection('queue');
    return queue.findOneAndUpdate(
      { stationName },
      {
        $pullAll: { queueItems },
        $set: { lastRemoved },
      },
      { returnDocument: 'after' },
    );
  }

  return {
    addQueueItems,
    deleteStationQueue,
    findStationQueue,
    findQueueEntries,
    insertStationQueue,
    removeQueueItems,
    updateStationQueue,
  };
}

module.exports = createQueuesRepository;
