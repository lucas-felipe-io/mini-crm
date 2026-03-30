import { FastifyRequest, FastifyReply } from 'fastify';
import { z } from 'zod';
import { PatientService } from '../services/PatientService';

const patientService = new PatientService();

const patientSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  phone: z.string().min(1, "Telefone é obrigatório"),
  email: z.string().email("E-mail inválido").optional().or(z.literal('')),
  cpf: z.string().regex(/^\d{3}\.\d{3}\.\d{3}\-\d{2}$|^\d{11}$/, "CPF inválido").optional().or(z.literal('')),
  address: z.string().optional().or(z.literal('')),
  birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data de nascimento inválida").optional().or(z.literal('')),
});

export class PatientController {
  async create(request: FastifyRequest, reply: FastifyReply) {
    const data = patientSchema.parse(request.body);
    const patient = await patientService.createPatient(data);
    return reply.status(201).send(patient);
  }

  async list(request: FastifyRequest, reply: FastifyReply) {
    const patients = await patientService.getAllPatients();
    return reply.send(patients);
  }
}
