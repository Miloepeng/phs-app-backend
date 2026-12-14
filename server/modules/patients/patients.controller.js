function sendServiceResult(res, result) {
  return res.status(result.status).json(result.body);
}

function createPatientsController({ patientsService }) {
  async function createPatient(req, res) {
    try {
      const result = await patientsService.createPatient(req.body, req.user);
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  async function getPatient(req, res) {
    const id = parseInt(req.params.id, 10);

    try {
      const result = await patientsService.getPatientRecord(id);
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  async function getPatientNames(req, res) {
    try {
      const result = await patientsService.getPatientNames(req.query);
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  async function getPatientNameMatches(req, res) {
    try {
      const result = await patientsService.getPatientNameMatches(req.query);
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  async function getSummaryReportData(req, res) {
    const patientId = parseInt(req.params.id, 10);

    try {
      const result = await patientsService.getSummaryReportData(patientId);
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  return {
    createPatient,
    getPatient,
    getPatientNames,
    getPatientNameMatches,
    getSummaryReportData,
  };
}

module.exports = createPatientsController;
