import { FastifyInstance } from 'fastify';
import { PatientController } from './controllers/PatientController';
import { AppointmentController } from './controllers/AppointmentController';

const patientController = new PatientController();
const appointmentController = new AppointmentController();


export async function routes(app: FastifyInstance) {
  app.post('/patients', patientController.create.bind(patientController));
  app.get('/patients', patientController.list.bind(patientController));

  app.post('/appointments', appointmentController.create.bind(appointmentController));
  app.get('/appointments', appointmentController.list.bind(appointmentController));
  app.put('/appointments/:id', appointmentController.update.bind(appointmentController));
  app.patch('/appointments/:id/status', appointmentController.changeStatus.bind(appointmentController));
  app.delete('/appointments/:id', appointmentController.remove.bind(appointmentController));
}
