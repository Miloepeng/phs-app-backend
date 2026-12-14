const express = require('express');
const createQueuesController = require('./queues.controller');
const createQueuesRepository = require('./queues.repository');
const createQueuesService = require('./queues.service');

function createQueuesRoutes({ getDb, authenticateToken }) {
  const router = express.Router();
  const queuesRepository = createQueuesRepository({ getDb });
  const queuesService = createQueuesService({ queuesRepository });
  const queuesController = createQueuesController({ queuesService });

  router.get('/queues', authenticateToken, queuesController.getQueueEntries);
  router.post('/queues/stations', authenticateToken, queuesController.createStationQueue);
  router.delete('/queues/stations/:stationName', authenticateToken, queuesController.deleteStationQueue);
  router.patch('/queues/stations/:stationName/items', authenticateToken, queuesController.addPatientsToStationQueue);
  router.patch('/queues/stations/:stationName/items/remove', authenticateToken, queuesController.removePatientsFromStationQueue);
  router.patch('/queues/stations/:stationName/items/first', authenticateToken, queuesController.removeFirstPatientFromStationQueue);
  router.patch('/queues/stations/:stationName/items/restore-last-removed', authenticateToken, queuesController.restoreLastRemovedToFront);

  return router;
}

module.exports = createQueuesRoutes;
