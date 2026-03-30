import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import fastify from 'fastify';
import { routes } from '../src/routes';
import { prisma } from '../src/db';

const app = fastify();
app.register(routes);

describe('Integration Tests: CRM flow', () => {
  let patientId: string;
  let appointmentId: string;

  beforeAll(async () => {
    await prisma.appointment.deleteMany();
    await prisma.patient.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('deve criar um paciente', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/patients',
      payload: { name: 'João Teste', phone: '11999999999' }
    });
    expect(res.statusCode).toBe(201);
    const body = JSON.parse(res.payload);
    patientId = body.id;
    expect(body.name).toBe('João Teste');
  });

  it('deve criar atendimento com status AGUARDANDO', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/appointments',
      payload: { patientId, description: 'Consulta de rotina' }
    });
    expect(res.statusCode).toBe(201);
    const body = JSON.parse(res.payload);
    appointmentId = body.id;
    expect(body.status).toBe('AGUARDANDO');
  });

  it('deve impedir transição inválida (AGUARDANDO -> FINALIZADO)', async () => {
    const res = await app.inject({
      method: 'PATCH',
      url: `/appointments/${appointmentId}/status`,
      payload: { status: 'FINALIZADO' }
    });
    expect(res.statusCode).toBe(400);
  });

  it('deve realizar fluxo sequencial completo até FINALIZADO', async () => {
    let res = await app.inject({
      method: 'PATCH',
      url: `/appointments/${appointmentId}/status`,
      payload: { status: 'EM_ATENDIMENTO' }
    });
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.payload).status).toBe('EM_ATENDIMENTO');

    res = await app.inject({
      method: 'PATCH',
      url: `/appointments/${appointmentId}/status`,
      payload: { status: 'FINALIZADO' }
    });
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.payload).status).toBe('FINALIZADO');
  });
});
