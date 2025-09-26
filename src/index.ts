import { Hono } from 'hono'
import { cors } from 'hono/cors';
import { handleEmpleadosRoutes } from './empleados/empleados.routes';

const app = new Hono<{ Bindings: CloudflareBindings }>()
// cambio
app.use('*', cors({
  origin: ['http://localhost:4200', 'https://frontveterinaria1-18g.pages.dev'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowHeaders: ['Authorization', 'Content-Type'],
  credentials: true
}));

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.route('/empleado', handleEmpleadosRoutes);

export default app