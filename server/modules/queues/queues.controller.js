function sendServiceResult(res, result) {
  return res.status(result.status).json(result.body);
}

function createQueuesController({ queuesService }) {
  async function getQueueEntries(req, res) {
    try {
      const result = await queuesService.getQueueEntries();
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  async function createStationQueue(req, res) {
    try {
      const result = await queuesService.createStationQueue(req.body.stationName);
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  async function deleteStationQueue(req, res) {
    try {
      const result = await queuesService.deleteStationQueue(req.params.stationName);
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  async function addPatientsToStationQueue(req, res) {
    try {
      const result = await queuesService.addPatientsToStationQueue(
        req.params.stationName,
        req.body.queueItems,
      );
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  async function removePatientsFromStationQueue(req, res) {
    try {
      const result = await queuesService.removePatientsFromStationQueue(
        req.params.stationName,
        req.body.queueItems,
        req.user,
      );
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  async function removeFirstPatientFromStationQueue(req, res) {
    try {
      const result = await queuesService.removeFirstPatientFromStationQueue(
        req.params.stationName,
        req.user,
      );
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  async function restoreLastRemovedToFront(req, res) {
    try {
      const result = await queuesService.restoreLastRemovedToFront(req.params.stationName);
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  return {
    addPatientsToStationQueue,
    createStationQueue,
    deleteStationQueue,
    getQueueEntries,
    removeFirstPatientFromStationQueue,
    removePatientsFromStationQueue,
    restoreLastRemovedToFront,
  };
}

module.exports = createQueuesController;
