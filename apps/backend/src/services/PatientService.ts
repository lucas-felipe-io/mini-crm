import { prisma } from '../db';

export class PatientService {
  async createPatient(data: { name: string; phone: string; email?: string; cpf?: string; address?: string; birthDate?: string }) {
    return prisma.patient.create({
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        cpf: data.cpf || null,
        address: data.address || null,
        birthDate: data.birthDate || null,
      },
    });
  }

  async getAllPatients() {
    return prisma.patient.findMany({ orderBy: { createdAt: 'desc' } });
  }
}
