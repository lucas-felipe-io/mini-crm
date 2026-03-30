import { FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { AppointmentService } from '../services/AppointmentService';

const appointmentService = new AppointmentService();

const appointmentSchema = z.object({
  patientId: z.string().uuid(),
  description: z.string().min(1),
});

const statusSchema = z.object({
  status: z.enum(['AGUARDANDO', 'EM_ATENDIMENTO', 'FINALIZADO']),
});

export class AppointmentController {
  async create(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { patientId, description } = appointmentSchema.parse(request.body);
      const appointment = await appointmentService.createAppointment(patientId, description);
      return reply.status(201).send(appointment);
    } catch (e: any) {
      if (e.message === 'Patient not found') return reply.status(404).send({ error: e.message });
      throw e;
    }
  }

  async list(request: FastifyRequest, reply: FastifyReply) {
    const appointments = await appointmentService.getAllAppointments();
    return reply.send(appointments);
  }

  async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = z.object({ id: z.string().uuid() }).parse(request.params);
    const { description } = z.object({ description: z.string().min(1) }).parse(request.body);
    const appointment = await appointmentService.updateDescription(id, description);
    return reply.send(appointment);
  }

  async changeStatus(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = z.object({ id: z.string().uuid() }).parse(request.params);
      const { status } = statusSchema.parse(request.body);
      // O TS do prisma entende 'AGUARDANDO' | 'EM_ATENDIMENTO'.. via enum no banco
      const appointment = await appointmentService.changeStatus(id, status as any);
      return reply.send(appointment);
    } catch (e: any) {
      if (e.message === 'Appointment not found') return reply.status(404).send({ error: e.message });
      if (e.message === 'Invalid state transition') return reply.status(400).send({ error: e.message });
      throw e;
    }
  }

  async remove(request: FastifyRequest, reply: FastifyReply) {
    const { id } = z.object({ id: z.string().uuid() }).parse(request.params);
    await appointmentService.deleteAppointment(id);
    return reply.status(204).send();
  }
}
