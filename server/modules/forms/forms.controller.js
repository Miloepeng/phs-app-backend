function sendServiceResult(res, result) {
  return res.status(result.status).json(result.body);
}

function createFormsController({ formsService }) {
  async function submitFormByKey(req, res) {
    const patientId = parseInt(req.params.patientId, 10);
    const formKey = req.params.formKey;
    const payload = req.body?.data || {};

    try {
      const result = await formsService.submitFormByKey(formKey, patientId, payload, req.user);
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  async function getPatientFormByKey(req, res) {
    const id = parseInt(req.params.patientId, 10);
    const formKey = req.params.formKey;

    try {
      const result = await formsService.getPatientFormByKey(id, formKey);
      return sendServiceResult(res, result);
    } catch (e) {
      return res.status(500).json({ result: false, error: e.message });
    }
  }

  return {
    submitFormByKey,
    getPatientFormByKey,
  };
}

module.exports = createFormsController;
