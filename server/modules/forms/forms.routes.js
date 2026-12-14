const express = require("express");
const createFormsController = require("./forms.controller");
const createFormsRepository = require("./forms.repository");
const createFormsService = require("./forms.service");
const createFormARepository = require("../formA/formA.repository");
const createFormAService = require("../formA/formA.service");
const createPrintQueuesRepository = require("../printQueues/printQueues.repository");
const createPrintQueuesService = require("../printQueues/printQueues.service");
const createStationsRepository = require("../stations/stations.repository");
const createStationsService = require("../stations/stations.service");
const createPreRegistrationsRepository = require("../preRegistrations/preRegistrations.repository");

function createFormsRoutes({ getDb, authenticateToken }) {
  const router = express.Router();
  const formsRepository = createFormsRepository({ getDb });
  const formARepository = createFormARepository({ getDb });
  const printQueuesRepository = createPrintQueuesRepository({ getDb });
  const printQueuesService = createPrintQueuesService({
    printQueuesRepository,
  });
  const formAService = createFormAService({
    formARepository,
    printQueuesService,
  });
  const stationsRepository = createStationsRepository({ getDb });
  const stationsService = createStationsService({ stationsRepository });
  const preRegistrationsRepository = createPreRegistrationsRepository({
    getDb,
  });
  const formsService = createFormsService({
    formsRepository,
    onFormSubmitted: stationsService.persistPatientStationCounts,
    onFormAReadyCheck: formAService.maybeEnqueueFormA,
    onRegistrationSubmitted:
      preRegistrationsRepository.markCompletedByPatientId,
    preparePatientProjection: stationsService.ensurePatientProjection,
  });
  const formsController = createFormsController({ formsService });

  router.get(
    "/patients/:patientId/forms/:formKey",
    authenticateToken,
    formsController.getPatientFormByKey,
  );
  router.post(
    "/patients/:patientId/forms/:formKey",
    authenticateToken,
    formsController.submitFormByKey,
  );

  return router;
}

module.exports = createFormsRoutes;
