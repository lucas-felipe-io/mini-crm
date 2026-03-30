import { prisma } from '../db';
import { AppointmentStatus } from '@prisma/client';

export class AppointmentService {
  async createAppointment(patientId: string, description: string) {
    const patientExists = await prisma.patient.findUnique({ where: { id: patientId } });
    if (!patientExists) {
      throw new Error('Patient not found');
    }
    return prisma.appointment.create({
      data: { patientId, description },
      include: { patient: true }
    });
  }

  async getAllAppointments() {
    return prisma.appointment.findMany({
      include: { patient: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateDescription(id: string, description: string) {
    return prisma.appointment.update({
      where: { id },
      data: { description },
      include: { patient: true }
    });
  }

  async changeStatus(id: string, newStatus: AppointmentStatus) {
    const appointment = await prisma.appointment.findUnique({ where: { id } });
    if (!appointment) throw new Error('Appointment not found');

    if (appointment.status === newStatus) return appointment;

    if (appointment.status === 'FINALIZADO' || 
       (appointment.status === 'EM_ATENDIMENTO' && newStatus === 'AGUARDANDO')) {
         throw new Error('Invalid state transition');
    }

    return prisma.appointment.update({
      where: { id },
      data: { status: newStatus },
      include: { patient: true }
    });
  }

  async deleteAppointment(id: string) {
    return prisma.appointment.delete({ where: { id } });
  }
}
