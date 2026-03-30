import fastify from 'fastify';
import cors from '@fastify/cors';
import { routes } from './routes';

const app = fastify({ logger: true });

app.register(cors, {
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
});

app.register(routes);

app.get('/', async (request, reply) => {
  return { status: 'ok', message: 'Mini CRM API is running' };
});

const start = async () => {
  try {
    const port = process.env.PORT ? Number(process.env.PORT) : 3333;
    await app.listen({ port, host: '0.0.0.0' });
    console.log(`Server listening at http://localhost:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
